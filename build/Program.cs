// TOEIC 600+: cửa sổ Windows hiển thị app web bằng WebView2.
// Toàn bộ nội dung nằm trong file .exe, tiến độ ghi ra tệp progress.json.
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.Globalization;
using System.IO;
using System.IO.Compression;
using System.Net;
using System.Reflection;
using System.Text;
using System.Threading;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

static class Program
{
    public static string DataDir;
    public static string PatchDir;
    public static string ActiveVersion = AppMeta.Version;

    [STAThread]
    static void Main()
    {
        // Bật TLS 1.2 để kiểm tra và tải bản cập nhật từ GitHub trên .NET Framework 4.x
        try { ServicePointManager.SecurityProtocol = (SecurityProtocolType)3072 | SecurityProtocolType.Tls; }
        catch { }

        AppDomain.CurrentDomain.AssemblyResolve += delegate(object s, ResolveEventArgs a)
        {
            byte[] b = Resource("lib/" + new AssemblyName(a.Name).Name + ".dll");
            return b == null ? null : Assembly.Load(b);
        };
        // Biến môi trường TOEIC600_DATA chỉ dùng khi chạy thử, để không đụng vào tiến độ thật.
        DataDir = Environment.GetEnvironmentVariable("TOEIC600_DATA");
        if (string.IsNullOrEmpty(DataDir))
            DataDir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "TOEIC600");

        bool first;
        using (new Mutex(true, "TOEIC600-" + DataDir.ToLowerInvariant().GetHashCode(), out first))
        {
            Application.EnableVisualStyles();
            if (!first) { MessageBox.Show("TOEIC 600+ đang mở rồi.", "TOEIC 600+"); return; }
            try { Start(); }
            catch (Exception e) { MessageBox.Show("Không mở được app.\n\n" + e.Message, "TOEIC 600+", MessageBoxButtons.OK, MessageBoxIcon.Error); }
        }
    }

    static void Start()
    {
        Directory.CreateDirectory(DataDir);
        PatchDir = Path.Combine(DataDir, "patch");
        InitPatch();
        byte[] dll = Resource("lib/WebView2Loader.dll");
        string dir = Path.Combine(DataDir, "bin"), file = Path.Combine(dir, "WebView2Loader.dll");
        Directory.CreateDirectory(dir);
        if (!File.Exists(file) || new FileInfo(file).Length != dll.Length) File.WriteAllBytes(file, dll);
        CoreWebView2Environment.SetLoaderDllFolderPath(dir);
        Application.Run(new MainForm());
    }

    /* Dùng thư mục patch nếu nó mới hơn .exe và .exe đủ mới để chạy nó (base.txt); không thì dọn sạch.
     * patch.old là bản vá liền trước, giữ lại để quay về khi bản vá mới bị lỗi. */
    public static void InitPatch()
    {
        ActiveVersion = AppMeta.Version;
        try
        {
            string old = PatchDir + ".old";
            // Lần cập nhật trước bị ngắt đúng lúc đổi thư mục: lấy lại bản cũ.
            if (!Directory.Exists(PatchDir) && Directory.Exists(old)) Directory.Move(old, PatchDir);
            string verFile = Path.Combine(PatchDir, "version.txt");
            if (!Directory.Exists(PatchDir) || !File.Exists(verFile)) return;
            string pvStr = File.ReadAllText(verFile, Encoding.UTF8).Trim().TrimStart('v', 'V');
            Version pv = Updater.ParseVersion(pvStr);
            Version bv = Updater.ParseVersion(AppMeta.Version);
            string baseFile = Path.Combine(PatchDir, "base.txt");
            Version need = File.Exists(baseFile) ? Updater.ParseVersion(File.ReadAllText(baseFile, Encoding.UTF8)) : null;
            if (pv != null && bv != null && pv > bv && (need == null || need <= bv))
            {
                ActiveVersion = pvStr;
            }
            else
            {
                try { Directory.Delete(PatchDir, true); } catch { }
                try { if (Directory.Exists(old)) Directory.Delete(old, true); } catch { }
            }
        }
        catch { }
    }

    /* Bản vá không mở được giao diện: bỏ nó, quay về bản vá liền trước hoặc nội dung trong .exe.
     * Ghi lại số bản lỗi để không tự nhắc cập nhật lên đúng bản đó nữa. */
    public static bool RollbackPatch()
    {
        string bad = ActiveVersion;
        try { File.WriteAllText(BadFile, bad, new UTF8Encoding(false)); } catch { }
        try { Directory.Delete(PatchDir, true); } catch { }
        // Không xóa được thì tạm bỏ qua thư mục này trong lần chạy hiện tại.
        if (Directory.Exists(PatchDir)) { ActiveVersion = AppMeta.Version; PatchDir = null; return true; }
        InitPatch();
        return ActiveVersion != bad;
    }

    static string BadFile { get { return Path.Combine(DataDir, "patch.bad"); } }

    public static bool IsBadVersion(string v)
    {
        try { return File.Exists(BadFile) && File.ReadAllText(BadFile, Encoding.UTF8).Trim() == v; }
        catch { return false; }
    }

    /* Ưu tiên đọc tài nguyên từ thư mục patch (nếu có bản vá), rồi mới rơi về tài nguyên nhúng trong .exe. */
    public static byte[] ReadWebAsset(string name)
    {
        if (!string.IsNullOrEmpty(PatchDir) && Directory.Exists(PatchDir) && !string.IsNullOrEmpty(name))
        {
            string rel = name.Replace('/', Path.DirectorySeparatorChar).TrimStart(Path.DirectorySeparatorChar);
            if (!rel.Contains("..") && !Path.IsPathRooted(rel))
            {
                string root = Path.GetFullPath(PatchDir);
                if (!root.EndsWith(Path.DirectorySeparatorChar.ToString())) root += Path.DirectorySeparatorChar;
                string full = Path.GetFullPath(Path.Combine(PatchDir, rel));
                if (full.StartsWith(root, StringComparison.OrdinalIgnoreCase) && File.Exists(full))
                {
                    try { return File.ReadAllBytes(full); } catch { }
                }
            }
        }
        return Resource("web/" + name);
    }

    public static byte[] Resource(string name)
    {
        using (Stream s = Assembly.GetExecutingAssembly().GetManifestResourceStream(name))
        {
            if (s == null) return null;
            byte[] b = new byte[s.Length];
            int n = 0;
            while (n < b.Length) n += s.Read(b, n, b.Length - n);
            return b;
        }
    }
}

/* Ghi qua tệp tạm rồi thay thế, nên mất điện giữa chừng không làm hỏng tiến độ.
 * Bản liền trước giữ ở progress.bak, và mỗi ngày giữ một bản trong thư mục backup (14 bản gần nhất). */
static class Store
{
    static string P(string n) { return Path.Combine(Program.DataDir, n); }

    static bool Usable(string s) { return s != null && s.StartsWith("{") && s.EndsWith("}"); }

    public static string Load()
    {
        List<string> files = new List<string> { P("progress.json"), P("progress.bak") };
        if (Directory.Exists(P("backup")))
        {
            string[] b = Directory.GetFiles(P("backup"), "*.json");
            Array.Sort(b); Array.Reverse(b);
            files.AddRange(b);
        }
        foreach (string f in files)
        {
            if (!File.Exists(f)) continue;
            string s = File.ReadAllText(f, Encoding.UTF8).Trim();
            if (Usable(s)) return s;
        }
        return null;
    }

    public static void Save(string json)
    {
        if (!Usable(json)) throw new InvalidDataException("Dữ liệu tiến độ không hợp lệ.");
        string main = P("progress.json"), tmp = P("progress.tmp");
        byte[] b = new UTF8Encoding(false).GetBytes(json);
        using (FileStream s = new FileStream(tmp, FileMode.Create)) { s.Write(b, 0, b.Length); s.Flush(true); }
        if (File.Exists(main)) File.Replace(tmp, main, P("progress.bak")); else File.Move(tmp, main);

        Directory.CreateDirectory(P("backup"));
        File.Copy(main, Path.Combine(P("backup"), DateTime.Now.ToString("yyyy-MM-dd") + ".json"), true);
        string[] old = Directory.GetFiles(P("backup"), "????-??-??.json");
        Array.Sort(old);
        for (int i = 0; i < old.Length - 14; i++) File.Delete(old[i]);
    }
}

class MainForm : Form
{
    const string Origin = "https://toeic.example/";
    readonly WebView2 web = new WebView2();
    Updater updater;
    string bootScriptId;
    // Theo dõi trang có mở được không khi đang chạy bản vá (app.js gửi "ready" sau khi vẽ xong).
    readonly System.Windows.Forms.Timer watch = new System.Windows.Forms.Timer();
    readonly Stopwatch sinceOpen = new Stopwatch(), sinceLoaded = new Stopwatch();
    bool ready;
    string pendingNote;

    public MainForm()
    {
        Text = "TOEIC 600+";
        Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath);
        AutoScaleMode = AutoScaleMode.Dpi;
        ClientSize = new Size(1180, 780);
        MinimumSize = new Size(400, 500);
        StartPosition = FormStartPosition.CenterScreen;
        WindowState = FormWindowState.Maximized;
        web.Dock = DockStyle.Fill;
        Controls.Add(web);
        updater = new Updater(PostMessage, delegate { Ui(Close); }, delegate { Ui(ReloadPatched); });
        watch.Interval = 500;
        watch.Tick += delegate { CheckOpened(); };
        FormClosing += delegate { watch.Stop(); updater.Cancel(); };
        Load += async delegate
        {
            try
            {
                CoreWebView2Environment env = await CoreWebView2Environment.CreateAsync(null, Path.Combine(Program.DataDir, "webview"));
                await web.EnsureCoreWebView2Async(env);
                CoreWebView2 c = web.CoreWebView2;
                c.Settings.AreDevToolsEnabled = Environment.GetEnvironmentVariable("TOEIC600_DATA") != null;
                c.Settings.IsStatusBarEnabled = false;
                c.AddWebResourceRequestedFilter(Origin + "*", CoreWebView2WebResourceContext.All);
                c.WebResourceRequested += Serve;
                c.WebMessageReceived += OnMessage;
                c.NavigationCompleted += delegate { if (!ready) sinceLoaded.Start(); };
                // Liên kết ra ngoài mở bằng trình duyệt mặc định, cửa sổ này chỉ hiển thị app.
                c.NewWindowRequested += delegate(object s, CoreWebView2NewWindowRequestedEventArgs e) { e.Handled = true; OpenOutside(e.Uri); };
                c.NavigationStarting += delegate(object s, CoreWebView2NavigationStartingEventArgs e)
                {
                    if (!e.Uri.StartsWith(Origin)) { e.Cancel = true; OpenOutside(e.Uri); }
                };
                string saved = Store.Load();
                bootScriptId = await c.AddScriptToExecuteOnDocumentCreatedAsync(
                    "window.__saved=" + (saved ?? "null") + ";window.__version=" + Updater.JsonStr(Program.ActiveVersion) + ";");
                Open(Origin + "index.html");
                web.Focus();
            }
            catch (WebView2RuntimeNotFoundException)
            {
                MessageBox.Show("Máy này thiếu Microsoft Edge WebView2 Runtime. Hãy cài từ trang của Microsoft rồi mở lại app.", "TOEIC 600+");
                Close();
            }
            catch (Exception e)
            {
                MessageBox.Show("Không mở được app.\n\n" + e.Message, "TOEIC 600+", MessageBoxButtons.OK, MessageBoxIcon.Error);
                Close();
            }
        };
    }

    void Open(string url)
    {
        ready = false;
        sinceLoaded.Reset();
        sinceOpen.Restart();
        if (Program.ActiveVersion != AppMeta.Version) watch.Start(); else watch.Stop();
        web.CoreWebView2.Navigate(url);
    }

    /* Trang đã tải xong 4 giây, hoặc đã chờ 45 giây, mà app.js chưa báo "ready": coi như bản vá lỗi. */
    void CheckOpened()
    {
        if (ready) { watch.Stop(); return; }
        if (sinceLoaded.ElapsedMilliseconds < 4000 && sinceOpen.ElapsedMilliseconds < 45000) return;
        watch.Stop();
        string bad = Program.ActiveVersion;
        if (!Program.RollbackPatch()) return;
        pendingNote = "Bản v" + bad + " không mở được nên app đã quay về v" + Program.ActiveVersion + ". Tiến độ học vẫn còn nguyên.";
        ReloadPatched();
    }

    async void ReloadPatched()
    {
        try
        {
            if (IsDisposed || web.CoreWebView2 == null) return;
            CoreWebView2 c = web.CoreWebView2;
            if (!string.IsNullOrEmpty(bootScriptId)) c.RemoveScriptToExecuteOnDocumentCreated(bootScriptId);
            string saved = Store.Load();
            bootScriptId = await c.AddScriptToExecuteOnDocumentCreatedAsync(
                "window.__saved=" + (saved ?? "null") + ";window.__version=" + Updater.JsonStr(Program.ActiveVersion) + ";");
            Open(Origin + "index.html?v=" + Uri.EscapeDataString(Program.ActiveVersion) + "#settings");
        }
        catch { }
    }

    void Ui(Action act)
    {
        if (IsDisposed) return;
        if (InvokeRequired) { try { BeginInvoke(act); } catch { } }
        else act();
    }

    void PostMessage(string msg)
    {
        Ui(delegate
        {
            if (!IsDisposed && web.CoreWebView2 != null) web.CoreWebView2.PostWebMessageAsString(msg);
        });
    }

    /* Toàn màn hình: bỏ viền cửa sổ rồi phóng to, che cả thanh tác vụ. */
    FormWindowState before = FormWindowState.Maximized;
    void FullScreen(bool on)
    {
        if (on == (FormBorderStyle == FormBorderStyle.None)) return;
        if (on)
        {
            before = WindowState == FormWindowState.Minimized ? FormWindowState.Maximized : WindowState;
            WindowState = FormWindowState.Normal; // phải về cỡ thường trước, nếu không Windows chừa lại thanh tác vụ
            FormBorderStyle = FormBorderStyle.None;
            WindowState = FormWindowState.Maximized;
        }
        else
        {
            WindowState = FormWindowState.Normal;
            FormBorderStyle = FormBorderStyle.Sizable;
            WindowState = before;
        }
        web.Focus();
    }

    static void OpenOutside(string uri)
    {
        if (uri.StartsWith("https://")) System.Diagnostics.Process.Start(uri);
    }

    void Serve(object sender, CoreWebView2WebResourceRequestedEventArgs e)
    {
        string name = Uri.UnescapeDataString(new Uri(e.Request.Uri).AbsolutePath.Substring(1));
        byte[] b = Program.ReadWebAsset(name);
        CoreWebView2Environment env = web.CoreWebView2.Environment;
        if (b == null) { e.Response = env.CreateWebResourceResponse(null, 404, "Not Found", ""); return; }
        string ext = Path.GetExtension(name);
        string type = ext == ".html" ? "text/html; charset=utf-8" : ext == ".js" ? "text/javascript; charset=utf-8"
            : ext == ".css" ? "text/css; charset=utf-8" : ext == ".svg" ? "image/svg+xml" : ext == ".jpg" ? "image/jpeg" : ext == ".mp3" ? "audio/mpeg" : ext == ".woff2" ? "font/woff2" : "application/octet-stream";
        // Trình phát cần trả lời theo đoạn (Range) thì mới tua được.
        string range = e.Request.Headers.Contains("Range") ? e.Request.Headers.GetHeader("Range") : "";
        System.Text.RegularExpressions.Match m = System.Text.RegularExpressions.Regex.Match(range, @"^bytes=(\d+)-(\d*)$");
        int from, to;
        if (ext == ".mp3" && m.Success && int.TryParse(m.Groups[1].Value, out from) && from < b.Length)
        {
            if (!int.TryParse(m.Groups[2].Value, out to) || to >= b.Length) to = b.Length - 1;
            if (to >= from)
            {
                e.Response = env.CreateWebResourceResponse(new MemoryStream(b, from, to - from + 1), 206, "Partial Content",
                    "Content-Type: " + type + "\r\nAccept-Ranges: bytes\r\nContent-Range: bytes " + from + "-" + to + "/" + b.Length + "\r\nContent-Length: " + (to - from + 1));
                return;
            }
        }
        string extra = ext == ".mp3" ? "\r\nAccept-Ranges: bytes" : "\r\nCache-Control: no-cache";
        e.Response = env.CreateWebResourceResponse(new MemoryStream(b), 200, "OK", "Content-Type: " + type + extra);
    }

    void OnMessage(object sender, CoreWebView2WebMessageReceivedEventArgs e)
    {
        if (!e.Source.StartsWith(Origin)) return;
        string m = e.TryGetWebMessageAsString();
        if (m == "ready")
        {
            ready = true;
            if (pendingNote != null) { updater.Report(pendingNote); pendingNote = null; }
            return;
        }
        if (m == "open-data") { Process.Start("explorer.exe", "\"" + Program.DataDir + "\""); return; }
        if (m == "fullscreen" || m == "windowed") { FullScreen(m == "fullscreen"); return; }
        if (m == "check-update") { updater.CheckAsync(false); return; }
        if (m == "check-update:auto") { updater.CheckAsync(true); return; }
        if (m == "install-update") { updater.InstallAsync(); return; }
        if (m == "cancel-update") { updater.Cancel(); return; }
        if (m == "open-release") { if (!string.IsNullOrEmpty(updater.ReleaseUrl)) OpenOutside(updater.ReleaseUrl); return; }
        if (!m.StartsWith("save:")) return;
        try { Store.Save(m.Substring(5)); web.CoreWebView2.PostWebMessageAsString("saved"); }
        catch (Exception) { web.CoreWebView2.PostWebMessageAsString("save-failed"); }
    }
}

/* Kiểm tra và tự cập nhật bản mới từ GitHub Releases.
 * Ưu tiên tải bản vá nhẹ patch.zip (nếu Release có đính kèm); không có thì tự rơi về tải TOEIC600.exe đầy đủ. */
class Updater
{
    readonly Action<string> send;
    readonly Action restartApp;
    readonly Action reloadPatched;
    volatile bool checking;
    volatile bool downloading;
    volatile bool cancelled;
    HttpWebRequest activeReq;

    string latestTag;
    string latestVerStr;
    string patchUrl;
    string exeUrl;
    public string ReleaseUrl { get; private set; }

    public Updater(Action<string> send, Action restartApp, Action reloadPatched)
    {
        this.send = send;
        this.restartApp = restartApp;
        this.reloadPatched = reloadPatched;
    }

    public void CheckAsync(bool auto)
    {
        if (checking || downloading) return;
        checking = true;
        if (!auto) Emit("{\"state\":\"checking\"}");
        Thread t = new Thread((ThreadStart)delegate
        {
            try
            {
                string curVerStr = Program.ActiveVersion;
                string tag = GetLatestTag();
                if (string.IsNullOrEmpty(tag))
                {
                    if (!auto) Emit("{\"state\":\"uptodate\",\"current\":" + JsonStr(curVerStr) + ",\"latest\":" + JsonStr(curVerStr) + "}");
                    return;
                }
                Version cur = ParseVersion(curVerStr);
                Version lat = ParseVersion(tag);
                string cleanLat = tag.TrimStart('v', 'V');
                if (cur != null && lat != null && lat > cur)
                {
                    latestTag = tag;
                    latestVerStr = cleanLat;
                    string escTag = Uri.EscapeDataString(tag);
                    if (auto && Program.IsBadVersion(cleanLat)) return; // bản này đã từng lỗi trên máy này, chỉ báo khi người dùng tự kiểm tra
                    ReleaseUrl = "https://github.com/" + AppMeta.Repo + "/releases/tag/" + escTag;
                    patchUrl = "https://github.com/" + AppMeta.Repo + "/releases/download/" + escTag + "/patch.zip";
                    exeUrl = "https://github.com/" + AppMeta.Repo + "/releases/download/" + escTag + "/TOEIC600.exe";
                    Emit("{\"state\":\"available\",\"current\":" + JsonStr(curVerStr) + ",\"latest\":" + JsonStr(cleanLat) + ",\"tag\":" + JsonStr(tag) + ",\"url\":" + JsonStr(ReleaseUrl) + "}");
                }
                else if (!auto)
                {
                    Emit("{\"state\":\"uptodate\",\"current\":" + JsonStr(curVerStr) + ",\"latest\":" + JsonStr(cleanLat) + ",\"tag\":" + JsonStr(tag) + "}");
                }
            }
            catch (Exception)
            {
                if (!auto) Emit("{\"state\":\"error\",\"msg\":" + JsonStr("Không kết nối được tới GitHub. Hãy kiểm tra lại mạng.") + "}");
            }
            finally { checking = false; }
        });
        t.IsBackground = true;
        t.Start();
    }

    public void InstallAsync()
    {
        if (downloading || string.IsNullOrEmpty(exeUrl)) return;
        downloading = true;
        cancelled = false;
        Emit("{\"state\":\"downloading\",\"pct\":0,\"mb\":\"0.0\",\"totalMb\":\"\",\"tag\":" + JsonStr(latestTag) + "}");
        Thread t = new Thread((ThreadStart)delegate
        {
            string patchZip = Path.Combine(Program.DataDir, "patch.zip.part");
            string curExe = Application.ExecutablePath;
            string newExe = Path.Combine(Path.GetDirectoryName(curExe), Path.GetFileName(curExe) + ".new");
            try
            {
                // Thử tải bản vá nhẹ patch.zip trước; nếu Release không có patch.zip (404) thì tải TOEIC600.exe đầy đủ.
                bool hasPatch = TryDownloadPatch(patchUrl, patchZip);
                if (cancelled)
                {
                    SafeDelete(patchZip);
                    EmitAvailable();
                    return;
                }
                // Gói vá sai số phiên bản, hoặc cần .exe mới hơn: bỏ qua, tải bản đầy đủ.
                if (hasPatch && !PatchFits(patchZip, latestVerStr))
                {
                    SafeDelete(patchZip);
                    hasPatch = false;
                }
                if (hasPatch)
                {
                    Emit("{\"state\":\"applying\",\"tag\":" + JsonStr(latestTag) + "}");
                    if (string.IsNullOrEmpty(Program.PatchDir)) Program.PatchDir = Path.Combine(Program.DataDir, "patch");
                    ApplyPatchZip(patchZip, Program.PatchDir, latestVerStr);
                    SafeDelete(patchZip);
                    Program.ActiveVersion = latestVerStr;
                    Thread.Sleep(150);
                    reloadPatched();
                    return;
                }

                DownloadFile(exeUrl, newExe);
                if (cancelled)
                {
                    SafeDelete(newExe);
                    EmitAvailable();
                    return;
                }
                FileInfo fi = new FileInfo(newExe);
                if (!fi.Exists || fi.Length < 1024 * 1024 || !HasHeader(newExe, 0x4D, 0x5A))
                {
                    SafeDelete(newExe);
                    throw new Exception("Tệp tải về không hợp lệ. Hãy thử lại hoặc tải trực tiếp từ GitHub.");
                }
                Emit("{\"state\":\"applying\",\"tag\":" + JsonStr(latestTag) + "}");
                LaunchReplaceScript(Process.GetCurrentProcess().Id, newExe, curExe);
                Thread.Sleep(250);
                restartApp();
            }
            catch (UnauthorizedAccessException)
            {
                SafeDelete(patchZip);
                SafeDelete(newExe);
                Emit("{\"state\":\"error\",\"msg\":" + JsonStr("Không có quyền ghi đè tại thư mục hiện tại. Hãy bấm Xem thay đổi để tải thủ công.") + "}");
            }
            catch (Exception ex)
            {
                SafeDelete(patchZip);
                SafeDelete(newExe);
                if (cancelled) EmitAvailable();
                else Emit("{\"state\":\"error\",\"msg\":" + JsonStr(ex.Message) + "}");
            }
            finally { activeReq = null; downloading = false; }
        });
        t.IsBackground = true;
        t.Start();
    }

    void EmitAvailable()
    {
        Emit("{\"state\":\"available\",\"current\":" + JsonStr(Program.ActiveVersion) + ",\"latest\":" + JsonStr(latestVerStr) + ",\"tag\":" + JsonStr(latestTag) + ",\"url\":" + JsonStr(ReleaseUrl) + "}");
    }

    bool TryDownloadPatch(string url, string destination)
    {
        try
        {
            DownloadFile(url, destination);
            return true;
        }
        catch (WebException wex)
        {
            HttpWebResponse resp = wex.Response as HttpWebResponse;
            if (resp != null && resp.StatusCode == HttpStatusCode.NotFound)
            {
                SafeDelete(destination);
                return false;
            }
            throw;
        }
    }

    /* version.txt trong gói phải đúng số bản phát hành, base.txt là bản .exe cũ nhất chạy được gói này. */
    static bool PatchFits(string zipPath, string versionStr)
    {
        if (!HasHeader(zipPath, 0x50, 0x4B)) throw new Exception("Gói cập nhật patch.zip không hợp lệ.");
        using (ZipArchive arc = ZipFile.OpenRead(zipPath))
        {
            Version inside = ParseVersion(ZipText(arc, "version.txt")), want = ParseVersion(versionStr);
            Version need = ParseVersion(ZipText(arc, "base.txt")), exe = ParseVersion(AppMeta.Version);
            return inside != null && inside == want && need != null && need <= exe;
        }
    }

    static string ZipText(ZipArchive arc, string name)
    {
        ZipArchiveEntry e = arc.GetEntry(name);
        if (e == null) return null;
        using (StreamReader r = new StreamReader(e.Open(), Encoding.UTF8)) return r.ReadToEnd().Trim();
    }

    /* Giải nén patch.zip vào thư mục tạm rồi thay cả thư mục patch. Bản vá liền trước giữ ở patch.old để quay về khi lỗi. */
    static void ApplyPatchZip(string zipPath, string targetDir, string versionStr)
    {
        if (!File.Exists(zipPath) || !HasHeader(zipPath, 0x50, 0x4B))
            throw new Exception("Gói cập nhật patch.zip không hợp lệ.");

        string staging = targetDir + ".staging";
        string backupOld = targetDir + ".old";
        SafeDeleteDir(staging);
        Directory.CreateDirectory(staging);

        string stagingRoot = Path.GetFullPath(staging);
        if (!stagingRoot.EndsWith(Path.DirectorySeparatorChar.ToString())) stagingRoot += Path.DirectorySeparatorChar;

        int extracted = 0;
        using (ZipArchive arc = ZipFile.OpenRead(zipPath))
        {
            foreach (ZipArchiveEntry entry in arc.Entries)
            {
                if (string.IsNullOrEmpty(entry.Name)) continue; // thư mục rỗng
                string rel = entry.FullName.Replace('/', Path.DirectorySeparatorChar).TrimStart(Path.DirectorySeparatorChar);
                if (rel.Contains("..") || Path.IsPathRooted(rel)) continue;
                string dest = Path.GetFullPath(Path.Combine(staging, rel));
                if (!dest.StartsWith(stagingRoot, StringComparison.OrdinalIgnoreCase)) continue;
                Directory.CreateDirectory(Path.GetDirectoryName(dest));
                entry.ExtractToFile(dest, true);
                extracted++;
            }
        }
        if (extracted == 0)
        {
            SafeDeleteDir(staging);
            throw new Exception("Gói cập nhật patch.zip trống.");
        }
        File.WriteAllText(Path.Combine(staging, "version.txt"), versionStr, new UTF8Encoding(false));

        SafeDeleteDir(backupOld);
        bool moved = Directory.Exists(targetDir);
        if (moved) Directory.Move(targetDir, backupOld);
        try { Directory.Move(staging, targetDir); }
        catch
        {
            if (moved) try { Directory.Move(backupOld, targetDir); } catch { }
            throw;
        }
    }

    static void SafeDeleteDir(string dir)
    {
        try { if (Directory.Exists(dir)) Directory.Delete(dir, true); } catch { }
    }

    public void Cancel()
    {
        if (!downloading) return;
        cancelled = true;
        try { if (activeReq != null) activeReq.Abort(); } catch { }
    }

    void DownloadFile(string url, string destination)
    {
        HttpWebRequest req = (HttpWebRequest)WebRequest.Create(url);
        req.UserAgent = "TOEIC600/" + AppMeta.Version;
        req.AllowAutoRedirect = true;
        req.Timeout = 30000;
        req.ReadWriteTimeout = 30000;
        activeReq = req;

        using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse())
        using (Stream input = resp.GetResponseStream())
        using (FileStream output = new FileStream(destination, FileMode.Create, FileAccess.Write, FileShare.None))
        {
            long total = resp.ContentLength;
            byte[] buf = new byte[65536];
            long received = 0;
            Stopwatch sw = Stopwatch.StartNew();
            long lastMs = 0;
            int n;
            while ((n = input.Read(buf, 0, buf.Length)) > 0)
            {
                if (cancelled) return;
                output.Write(buf, 0, n);
                received += n;
                long now = sw.ElapsedMilliseconds;
                if (now - lastMs >= 150 || (total > 0 && received >= total))
                {
                    lastMs = now;
                    int pct = total > 0 ? (int)Math.Min(100, (received * 100L) / total) : 0;
                    string mb = (received / 1048576.0).ToString("0.0", CultureInfo.InvariantCulture);
                    string totalMb = total > 0 ? (total / 1048576.0).ToString("0.0", CultureInfo.InvariantCulture) : "";
                    Emit("{\"state\":\"downloading\",\"pct\":" + pct + ",\"mb\":" + JsonStr(mb) + ",\"totalMb\":" + JsonStr(totalMb) + ",\"tag\":" + JsonStr(latestTag) + "}");
                }
            }
            output.Flush();
            // Mất mạng giữa chừng có thể kết thúc êm mà không báo lỗi, nên phải so đủ số byte.
            if (total > 0 && received != total) throw new IOException("Tải chưa hết tệp vì mạng bị ngắt. Hãy thử lại.");
        }
    }

    public void Report(string msg)
    {
        Emit("{\"state\":\"error\",\"msg\":" + JsonStr(msg) + ",\"current\":" + JsonStr(Program.ActiveVersion) + "}");
    }

    static string GetLatestTag()
    {
        string url = "https://github.com/" + AppMeta.Repo + "/releases/latest";
        HttpWebRequest req = (HttpWebRequest)WebRequest.Create(url);
        req.UserAgent = "TOEIC600/" + AppMeta.Version;
        req.AllowAutoRedirect = false;
        req.Timeout = 15000;
        using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse())
        {
            string loc = resp.Headers["Location"];
            if (string.IsNullOrEmpty(loc)) return null;
            int idx = loc.IndexOf("/releases/tag/", StringComparison.OrdinalIgnoreCase);
            if (idx < 0) return null;
            string tag = loc.Substring(idx + "/releases/tag/".Length);
            int q = tag.IndexOfAny(new char[] { '?', '#', '/' });
            if (q >= 0) tag = tag.Substring(0, q);
            return Uri.UnescapeDataString(tag).Trim();
        }
    }

    public static Version ParseVersion(string raw)
    {
        if (string.IsNullOrEmpty(raw)) return null;
        string s = raw.Trim().TrimStart('v', 'V');
        int cut = s.IndexOfAny(new char[] { '-', '+' });
        if (cut >= 0) s = s.Substring(0, cut);
        string[] parts = s.Split('.');
        if (parts.Length == 0 || parts.Length > 4) return null;
        int[] nums = new int[4];
        for (int i = 0; i < parts.Length; i++)
        {
            int v;
            if (!int.TryParse(parts[i], out v) || v < 0) return null;
            nums[i] = v;
        }
        return new Version(nums[0], nums[1], nums[2], nums[3]);
    }

    static bool HasHeader(string path, byte b0, byte b1)
    {
        using (FileStream fs = File.OpenRead(path))
        {
            return fs.ReadByte() == b0 && fs.ReadByte() == b1;
        }
    }

    static void LaunchReplaceScript(int pid, string src, string dst)
    {
        string sEsc = src.Replace("'", "''");
        string dEsc = dst.Replace("'", "''");
        string ps =
            "$p=" + pid + ";$s='" + sEsc + "';$d='" + dEsc + "';" +
            "for($i=0;$i-lt 40;$i++){if(-not(Get-Process -Id $p -ErrorAction SilentlyContinue)){break};Start-Sleep -Milliseconds 250};" +
            "for($i=0;$i-lt 20;$i++){try{Move-Item -LiteralPath $s -Destination $d -Force;break}catch{Start-Sleep -Milliseconds 300}};" +
            "Start-Process -FilePath $d -WorkingDirectory (Split-Path -LiteralPath $d)";
        string encoded = Convert.ToBase64String(Encoding.Unicode.GetBytes(ps));
        Process.Start(new ProcessStartInfo("powershell.exe", "-NoProfile -WindowStyle Hidden -EncodedCommand " + encoded)
        {
            CreateNoWindow = true,
            UseShellExecute = false
        });
    }

    static void SafeDelete(string path)
    {
        try { if (File.Exists(path)) File.Delete(path); } catch { }
    }

    void Emit(string json)
    {
        send("upd:" + json);
    }

    public static string JsonStr(string s)
    {
        if (s == null) return "null";
        StringBuilder sb = new StringBuilder(s.Length + 2);
        sb.Append('"');
        foreach (char c in s)
        {
            if (c == '\\') sb.Append("\\\\");
            else if (c == '"') sb.Append("\\\"");
            else if (c == '\r') sb.Append("\\r");
            else if (c == '\n') sb.Append("\\n");
            else if (c == '\t') sb.Append("\\t");
            else sb.Append(c);
        }
        sb.Append('"');
        return sb.ToString();
    }
}
