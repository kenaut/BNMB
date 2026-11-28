import { downloadProgressBackup } from "../storage/persistence";

const NEW_SITE_URL = "https://bnmb-apf.pages.dev/";

/**
 * 首页顶部迁移提示：引导用户前往新站点，并提供一键导出旧数据。
 * 导出仍在本机生成文件，不经过任何服务器。
 */
export default function MigrationBanner() {
  return (
    <section style={cardStyle}>
      <p style={{ margin: 0, fontSize: 15, fontWeight: 600 }}>网页端现已迁移！</p>
      <a href={NEW_SITE_URL} target="_blank" rel="noreferrer" style={linkStyle}>
        {NEW_SITE_URL}
      </a>
      <button type="button" onClick={() => downloadProgressBackup()} style={btnStyle}>
        一键导出数据
      </button>
      <p style={{ margin: 0, fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.6 }}>
        先导出当前学习数据，再到新站点「设置 → 数据管理 → 导入数据」恢复进度。
      </p>
    </section>
  );
}

const cardStyle: React.CSSProperties = {
  backgroundColor: "var(--accent-bg)",
  border: "1px solid var(--accent)",
  borderRadius: 8,
  padding: "14px 16px",
  display: "grid",
  gap: 10,
};

const linkStyle: React.CSSProperties = {
  display: "block",
  padding: "10px 12px",
  borderRadius: 6,
  backgroundColor: "var(--accent)",
  color: "var(--surface)",
  fontSize: 15,
  fontWeight: 600,
  textAlign: "center",
  textDecoration: "none",
  wordBreak: "break-all",
};

const btnStyle: React.CSSProperties = {
  minHeight: 38,
  padding: "6px 16px",
  fontSize: 14,
  fontWeight: 600,
  border: "1px solid var(--accent)",
  borderRadius: 6,
  cursor: "pointer",
  backgroundColor: "var(--surface)",
  color: "var(--accent)",
};
