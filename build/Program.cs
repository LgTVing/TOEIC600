// TOEIC 600+: cửa sổ Windows hiển thị app web bằng WebView2.
// Toàn bộ nội dung nằm trong file .exe, tiến độ ghi ra tệp progress.json.
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.Globalization;
using System.IO;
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
        byte[] dll = Resource("lib/WebView2Loader.dll");
        string dir = Path.Combine(DataDir, "bin"), file = Path.Combine(dir, "WebView2Loader.dll");
        Directory.CreateDirectory(dir);
        if (!File.Exists(file) || new FileInfo(file).Length != dll.Length) File.WriteAllBytes(file, dll);
        CoreWebView2Environment.SetLoaderDllFolderPath(dir);
        Application.Run(new MainForm());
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
        updater = new Updater(PostMessage, delegate { Ui(Close); });
        FormClosing += delegate { updater.Cancel(); };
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
                // Liên kết ra ngoài mở bằng trình duyệt mặc định, cửa sổ này chỉ hiển thị app.
                c.NewWindowRequested += delegate(object s, CoreWebView2NewWindowRequestedEventArgs e) { e.Handled = true; OpenOutside(e.Uri); };
                c.NavigationStarting += delegate(object s, CoreWebView2NavigationStartingEventArgs e)
                {
                    if (!e.Uri.StartsWith(Origin)) { e.Cancel = true; OpenOutside(e.Uri); }
                };
                string saved = Store.Load();
                await c.AddScriptToExecuteOnDocumentCreatedAsync(
                    "window.__saved=" + (saved ?? "null") + ";window.__version=" + Updater.JsonStr(AppMeta.Version) + ";");
                c.Navigate(Origin + "index.html");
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
        byte[] b = Program.Resource("web/" + name);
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
        e.Response = env.CreateWebResourceResponse(new MemoryStream(b), 200, "OK", "Content-Type: " + type + (ext == ".mp3" ? "\r\nAccept-Ranges: bytes" : ""));
    }

    void OnMessage(object sender, CoreWebView2WebMessageReceivedEventArgs e)
    {
        if (!e.Source.StartsWith(Origin)) return;
        string m = e.TryGetWebMessageAsString();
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

/* Kiểm tra và tự cập nhật bản mới từ GitHub Releases (dùng redirect /releases/latest để không bị giới hạn API). */
class Updater
{
    readonly Action<string> send;
    readonly Action restartApp;
    volatile bool checking;
    volatile bool downloading;
    volatile bool cancelled;
    HttpWebRequest activeReq;

    string latestTag;
    string latestVerStr;
    string downloadUrl;
    public string ReleaseUrl { get; private set; }

    public Updater(Action<string> send, Action restartApp)
    {
        this.send = send;
        this.restartApp = restartApp;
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
                string tag = GetLatestTag();
                if (string.IsNullOrEmpty(tag))
                {
                    if (!auto) Emit("{\"state\":\"uptodate\",\"current\":" + JsonStr(AppMeta.Version) + ",\"latest\":" + JsonStr(AppMeta.Version) + "}");
                    return;
                }
                Version cur = ParseVersion(AppMeta.Version);
                Version lat = ParseVersion(tag);
                string cleanLat = tag.TrimStart('v', 'V');
                if (cur != null && lat != null && lat > cur)
                {
                    latestTag = tag;
                    latestVerStr = cleanLat;
                    ReleaseUrl = "https://github.com/" + AppMeta.Repo + "/releases/tag/" + Uri.EscapeDataString(tag);
                    downloadUrl = "https://github.com/" + AppMeta.Repo + "/releases/download/" + Uri.EscapeDataString(tag) + "/TOEIC600.exe";
                    Emit("{\"state\":\"available\",\"current\":" + JsonStr(AppMeta.Version) + ",\"latest\":" + JsonStr(cleanLat) + ",\"tag\":" + JsonStr(tag) + ",\"url\":" + JsonStr(ReleaseUrl) + "}");
                }
                else if (!auto)
                {
                    Emit("{\"state\":\"uptodate\",\"current\":" + JsonStr(AppMeta.Version) + ",\"latest\":" + JsonStr(cleanLat) + ",\"tag\":" + JsonStr(tag) + "}");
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
        if (downloading || string.IsNullOrEmpty(downloadUrl)) return;
        downloading = true;
        cancelled = false;
        Emit("{\"state\":\"downloading\",\"pct\":0,\"mb\":\"0.0\",\"totalMb\":\"\",\"tag\":" + JsonStr(latestTag) + "}");
        Thread t = new Thread((ThreadStart)delegate
        {
            string curExe = Application.ExecutablePath;
            string dir = Path.GetDirectoryName(curExe);
            string newExe = Path.Combine(dir, Path.GetFileName(curExe) + ".new");
            try
            {
                DownloadFile(downloadUrl, newExe);
                if (cancelled)
                {
                    SafeDelete(newExe);
                    Emit("{\"state\":\"available\",\"current\":" + JsonStr(AppMeta.Version) + ",\"latest\":" + JsonStr(latestVerStr) + ",\"tag\":" + JsonStr(latestTag) + ",\"url\":" + JsonStr(ReleaseUrl) + "}");
                    return;
                }
                FileInfo fi = new FileInfo(newExe);
                if (!fi.Exists || fi.Length < 1024 * 1024 || !HasExeHeader(newExe))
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
                SafeDelete(newExe);
                Emit("{\"state\":\"error\",\"msg\":" + JsonStr("Không có quyền ghi đè tại thư mục hiện tại. Hãy bấm Xem thay đổi để tải thủ công.") + "}");
            }
            catch (Exception ex)
            {
                SafeDelete(newExe);
                if (cancelled)
                {
                    Emit("{\"state\":\"available\",\"current\":" + JsonStr(AppMeta.Version) + ",\"latest\":" + JsonStr(latestVerStr) + ",\"tag\":" + JsonStr(latestTag) + ",\"url\":" + JsonStr(ReleaseUrl) + "}");
                }
                else
                {
                    Emit("{\"state\":\"error\",\"msg\":" + JsonStr(ex.Message) + "}");
                }
            }
            finally { activeReq = null; downloading = false; }
        });
        t.IsBackground = true;
        t.Start();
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
        }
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

    static Version ParseVersion(string raw)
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

    static bool HasExeHeader(string path)
    {
        using (FileStream fs = File.OpenRead(path))
        {
            return fs.ReadByte() == 0x4D && fs.ReadByte() == 0x5A;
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
