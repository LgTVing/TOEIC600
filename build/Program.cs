// TOEIC 600+: cửa sổ Windows hiển thị app web bằng WebView2.
// Toàn bộ nội dung nằm trong file .exe, tiến độ ghi ra tệp progress.json.
using System;
using System.Collections.Generic;
using System.Drawing;
using System.IO;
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
                await c.AddScriptToExecuteOnDocumentCreatedAsync("window.__saved=" + (saved ?? "null") + ";");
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
        e.Response = env.CreateWebResourceResponse(new MemoryStream(b), 200, "OK", "Content-Type: " + type);
    }

    void OnMessage(object sender, CoreWebView2WebMessageReceivedEventArgs e)
    {
        if (!e.Source.StartsWith(Origin)) return;
        string m = e.TryGetWebMessageAsString();
        if (m == "open-data") { System.Diagnostics.Process.Start("explorer.exe", "\"" + Program.DataDir + "\""); return; }
        if (m == "fullscreen" || m == "windowed") { FullScreen(m == "fullscreen"); return; }
        if (!m.StartsWith("save:")) return;
        try { Store.Save(m.Substring(5)); web.CoreWebView2.PostWebMessageAsString("saved"); }
        catch (Exception) { web.CoreWebView2.PostWebMessageAsString("save-failed"); }
    }
}
