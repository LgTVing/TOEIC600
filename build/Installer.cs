// Trình cài đặt trực tuyến TOEIC 600+: tải TOEIC600.exe từ GitHub Releases,
// lưu vào %LOCALAPPDATA%\TOEIC600, tạo shortcut Desktop & Start Menu rồi mở app.
using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Net;
using System.Reflection;
using System.Threading;
using System.Windows.Forms;

static class InstallerProgram
{
    [STAThread]
    static void Main()
    {
        // Bật TLS 1.2 (3072) để tải được từ GitHub trên .NET Framework 4.x
        try { ServicePointManager.SecurityProtocol = (SecurityProtocolType)3072 | SecurityProtocolType.Tls; }
        catch { }

        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        Application.Run(new SetupForm());
    }
}

class SetupForm : Form
{
    const string AppName = "TOEIC 600+";
    const string ExeName = "TOEIC600.exe";

    readonly Label titleLabel = new Label();
    readonly Label statusLabel = new Label();
    readonly Label detailLabel = new Label();
    readonly ProgressBar bar = new ProgressBar();
    readonly Button actionBtn = new Button();
    readonly Button cancelBtn = new Button();

    volatile bool cancelled;
    volatile bool busy;
    HttpWebRequest currentReq;

    readonly string installDir;
    readonly string exePath;

    public SetupForm()
    {
        installDir = Path.Combine(
            Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
            "TOEIC600");
        exePath = Path.Combine(installDir, ExeName);

        Text = "Cài đặt " + AppName;
        Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath);
        FormBorderStyle = FormBorderStyle.FixedDialog;
        MaximizeBox = false;
        MinimizeBox = true;
        StartPosition = FormStartPosition.CenterScreen;
        AutoScaleMode = AutoScaleMode.Dpi;
        ClientSize = new Size(460, 185);
        BackColor = Color.White;
        Font = new Font("Segoe UI", 9.5f);

        titleLabel.Text = "Đang cài đặt " + AppName;
        titleLabel.Font = new Font("Segoe UI", 13f, FontStyle.Bold);
        titleLabel.ForeColor = Color.FromArgb(27, 63, 209);
        titleLabel.SetBounds(22, 18, 416, 30);

        statusLabel.Text = "Đang chuẩn bị kết nối tới GitHub...";
        statusLabel.ForeColor = Color.FromArgb(40, 40, 40);
        statusLabel.SetBounds(22, 56, 416, 22);

        bar.Style = ProgressBarStyle.Marquee;
        bar.MarqueeAnimationSpeed = 25;
        bar.Minimum = 0;
        bar.Maximum = 1000;
        bar.SetBounds(22, 84, 416, 22);

        detailLabel.Text = "";
        detailLabel.ForeColor = Color.FromArgb(110, 110, 110);
        detailLabel.Font = new Font("Segoe UI", 8.5f);
        detailLabel.SetBounds(22, 112, 416, 20);

        actionBtn.Text = "Thử lại";
        actionBtn.Visible = false;
        actionBtn.SetBounds(252, 142, 88, 30);
        actionBtn.Click += delegate { StartInstall(); };

        cancelBtn.Text = "Hủy";
        cancelBtn.SetBounds(350, 142, 88, 30);
        cancelBtn.Click += delegate { CancelOrClose(); };

        Controls.AddRange(new Control[] { titleLabel, statusLabel, bar, detailLabel, actionBtn, cancelBtn });

        Shown += delegate { StartInstall(); };
        FormClosing += delegate(object s, FormClosingEventArgs e)
        {
            if (busy && !cancelled)
            {
                cancelled = true;
                try { if (currentReq != null) currentReq.Abort(); } catch { }
            }
        };
    }

    void CancelOrClose()
    {
        if (busy)
        {
            cancelled = true;
            cancelBtn.Enabled = false;
            SetStatus("Đang hủy...", "");
            try { if (currentReq != null) currentReq.Abort(); } catch { }
        }
        else
        {
            Close();
        }
    }

    void StartInstall()
    {
        if (busy) return;
        busy = true;
        cancelled = false;
        actionBtn.Visible = false;
        cancelBtn.Text = "Hủy";
        cancelBtn.Enabled = true;
        titleLabel.Text = "Đang cài đặt " + AppName;
        bar.Style = ProgressBarStyle.Marquee;
        bar.Value = 0;
        SetStatus("Đang kết nối tới GitHub...", InstallerConfig.DownloadUrl);

        Thread t = new Thread(RunInstall);
        t.IsBackground = true;
        t.Start();
    }

    void RunInstall()
    {
        string tempPath = Path.Combine(installDir, ExeName + ".part");
        try
        {
            Directory.CreateDirectory(installDir);
            DownloadFile(InstallerConfig.DownloadUrl, tempPath);
            if (cancelled) { SafeDelete(tempPath); FinishCancelled(); return; }

            // Kiểm tra tệp tải về thực sự là tệp .exe hợp lệ (tránh trang HTML lỗi)
            FileInfo fi = new FileInfo(tempPath);
            if (!fi.Exists || fi.Length < 1024 * 1024 || !HasExeHeader(tempPath))
            {
                SafeDelete(tempPath);
                throw new Exception("Tệp tải về không hợp lệ. Hãy kiểm tra lại link phát hành trên GitHub Releases.");
            }

            SetProgress(1000, "Đang hoàn tất cài đặt...", "Đang lưu ứng dụng và tạo biểu tượng...");

            // Nếu TOEIC600.exe đang chạy, thử đóng trước khi ghi đè
            TryStopRunningApp();

            if (File.Exists(exePath)) File.Delete(exePath);
            File.Move(tempPath, exePath);

            CreateShortcut(
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory), AppName + ".lnk"),
                exePath, installDir, "Ứng dụng học " + AppName);
            CreateShortcut(
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Programs), AppName + ".lnk"),
                exePath, installDir, "Ứng dụng học " + AppName);

            SetProgress(1000, "Cài đặt hoàn tất! Đang mở " + AppName + "...", "");
            Process.Start(new ProcessStartInfo(exePath) { WorkingDirectory = installDir, UseShellExecute = true });

            Thread.Sleep(700);
            Ui(delegate { busy = false; Close(); });
        }
        catch (Exception ex)
        {
            SafeDelete(tempPath);
            if (cancelled) { FinishCancelled(); return; }

            string msg = ex.Message;
            WebException wex = ex as WebException;
            if (wex != null && wex.Response is HttpWebResponse)
            {
                HttpStatusCode code = ((HttpWebResponse)wex.Response).StatusCode;
                if (code == HttpStatusCode.NotFound)
                    msg = "Không tìm thấy bản phát hành trên GitHub (lỗi 404). Kiểm tra repo đã Public và đã tạo Release chứa TOEIC600.exe chưa.";
            }

            Ui(delegate
            {
                busy = false;
                titleLabel.Text = "Cài đặt chưa hoàn tất";
                bar.Style = ProgressBarStyle.Blocks;
                bar.Value = 0;
                statusLabel.Text = "Có lỗi xảy ra khi tải hoặc cài đặt.";
                detailLabel.Text = "";
                actionBtn.Visible = true;
                cancelBtn.Text = "Đóng";
                cancelBtn.Enabled = true;
                MessageBox.Show(this, msg, "Cài đặt " + AppName, MessageBoxButtons.OK, MessageBoxIcon.Error);
            });
        }
    }

    void FinishCancelled()
    {
        Ui(delegate { busy = false; Close(); });
    }

    void DownloadFile(string url, string destination)
    {
        HttpWebRequest req = (HttpWebRequest)WebRequest.Create(url);
        req.UserAgent = "TOEIC600-Setup/1.0";
        req.AllowAutoRedirect = true;
        req.Timeout = 30000;
        req.ReadWriteTimeout = 30000;
        currentReq = req;

        using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse())
        using (Stream input = resp.GetResponseStream())
        using (FileStream output = new FileStream(destination, FileMode.Create, FileAccess.Write, FileShare.None))
        {
            long total = resp.ContentLength;
            byte[] buf = new byte[65536];
            long received = 0;
            Stopwatch sw = Stopwatch.StartNew();
            long lastUpdate = 0;

            if (total > 0)
            {
                Ui(delegate { bar.Style = ProgressBarStyle.Blocks; bar.Value = 0; });
            }

            int n;
            while ((n = input.Read(buf, 0, buf.Length)) > 0)
            {
                if (cancelled) return;
                output.Write(buf, 0, n);
                received += n;

                long now = sw.ElapsedMilliseconds;
                if (now - lastUpdate >= 120 || (total > 0 && received >= total))
                {
                    lastUpdate = now;
                    double speedMb = sw.Elapsed.TotalSeconds > 0.2 ? (received / 1048576.0) / sw.Elapsed.TotalSeconds : 0;
                    if (total > 0)
                    {
                        int permille = (int)Math.Min(1000, (received * 1000L) / total);
                        double pct = (received * 100.0) / total;
                        string status = string.Format("Đang tải {0}... ({1:0.#}%)", AppName, pct);
                        string detail = string.Format("{0:0.0} MB / {1:0.0} MB  •  {2:0.1} MB/s",
                            received / 1048576.0, total / 1048576.0, speedMb);
                        SetProgress(permille, status, detail);
                    }
                    else
                    {
                        string status = string.Format("Đang tải {0}...", AppName);
                        string detail = string.Format("Đã tải {0:0.0} MB  •  {1:0.1} MB/s",
                            received / 1048576.0, speedMb);
                        SetStatus(status, detail);
                    }
                }
            }
            output.Flush();
        }
        currentReq = null;
    }

    static bool HasExeHeader(string path)
    {
        using (FileStream fs = File.OpenRead(path))
        {
            return fs.ReadByte() == 0x4D && fs.ReadByte() == 0x5A; // "MZ"
        }
    }

    void TryStopRunningApp()
    {
        foreach (Process p in Process.GetProcessesByName("TOEIC600"))
        {
            try
            {
                p.CloseMainWindow();
                if (!p.WaitForExit(3000)) p.Kill();
                p.WaitForExit(2000);
            }
            catch { }
        }
    }

    static void CreateShortcut(string shortcutPath, string targetPath, string workingDir, string description)
    {
        Type shellType = Type.GetTypeFromProgID("WScript.Shell");
        if (shellType == null) return;
        object shell = Activator.CreateInstance(shellType);
        object link = shellType.InvokeMember("CreateShortcut", BindingFlags.InvokeMethod, null, shell, new object[] { shortcutPath });
        Type linkType = link.GetType();
        linkType.InvokeMember("TargetPath", BindingFlags.SetProperty, null, link, new object[] { targetPath });
        linkType.InvokeMember("WorkingDirectory", BindingFlags.SetProperty, null, link, new object[] { workingDir });
        linkType.InvokeMember("IconLocation", BindingFlags.SetProperty, null, link, new object[] { targetPath + ",0" });
        linkType.InvokeMember("Description", BindingFlags.SetProperty, null, link, new object[] { description });
        linkType.InvokeMember("Save", BindingFlags.InvokeMethod, null, link, null);
    }

    static void SafeDelete(string path)
    {
        try { if (File.Exists(path)) File.Delete(path); } catch { }
    }

    void SetStatus(string status, string detail)
    {
        Ui(delegate { statusLabel.Text = status; detailLabel.Text = detail; });
    }

    void SetProgress(int permille, string status, string detail)
    {
        Ui(delegate
        {
            if (bar.Style != ProgressBarStyle.Blocks) bar.Style = ProgressBarStyle.Blocks;
            bar.Value = Math.Max(0, Math.Min(1000, permille));
            statusLabel.Text = status;
            detailLabel.Text = detail;
        });
    }

    void Ui(Action act)
    {
        if (IsDisposed) return;
        if (InvokeRequired) { try { BeginInvoke(act); } catch { } }
        else act();
    }
}
