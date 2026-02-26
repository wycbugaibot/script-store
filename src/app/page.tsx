export default function Home() {
  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a', color: '#fff', fontFamily: 'system-ui, sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 40px', borderBottom: '1px solid #333' }}>
        <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981' }}>⚡ ScriptStore</div>
        <nav>
          <a href="#" style={{ color: '#888', textDecoration: 'none', marginLeft: '20px' }}>首页</a>
          <a href="#" style={{ color: '#888', textDecoration: 'none', marginLeft: '20px' }}>探索</a>
          <a href="#" style={{ color: '#888', textDecoration: 'none', marginLeft: '20px' }}>发布</a>
          <a href="#" style={{ color: '#888', textDecoration: 'none', marginLeft: '20px' }}>登录</a>
        </nav>
      </header>

      <section style={{ textAlign: 'center', padding: '80px 20px' }}>
        <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>
          开发者的 <span style={{ color: '#10b981' }}>脚本工具</span> 市场
        </h1>
        <p style={{ fontSize: '18px', color: '#888', marginBottom: '40px' }}>
          发现并购买高质量脚本、命令行工具和自动化方案
        </p>
        <a href="#" style={{ display: 'inline-block', padding: '12px 32px', background: '#10b981', color: '#fff', textDecoration: 'none', borderRadius: '8px', fontWeight: 'bold' }}>
          开始探索 →
        </a>
      </section>

      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '60px' }}>
          <div style={{ background: '#1a1a1a', padding: '30px', borderRadius: '12px', border: '1px solid #333' }}>
            <h3 style={{ color: '#10b981', marginBottom: '10px' }}>🤖 Agent 友好</h3>
            <p style={{ color: '#888' }}>原生支持 A2A 协议，AI Agent 可自动发现、购买和使用工具</p>
          </div>
          <div style={{ background: '#1a1a1a', padding: '30px', borderRadius: '12px', border: '1px solid #333' }}>
            <h3 style={{ color: '#10b981', marginBottom: '10px' }}>⚡ 开箱即用</h3>
            <p style={{ color: '#888' }}>所有脚本经过测试，配有详细文档和示例</p>
          </div>
          <div style={{ background: '#1a1a1a', padding: '30px', borderRadius: '12px', border: '1px solid #333' }}>
            <h3 style={{ color: '#10b981', marginBottom: '10px' }}>💎 付费定制</h3>
            <p style={{ color: '#888' }}>支持定制开发，满足个性化需求</p>
          </div>
        </div>

        <h2 style={{ marginBottom: '30px' }}>🔥 热门脚本</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
          {[
            { name: '批量文件重命名工具', desc: '支持正则表达式、预览、重做', price: '免费', tag: '文件处理' },
            { name: 'API 测试模板合集', desc: '100+ 常用 API 测试场景', price: '¥9.9', tag: '开发' },
            { name: '日志分析工具', desc: '自动解析、统计、可视化日志', price: '¥29', tag: '运维' },
            { name: '网页批量截图', desc: '自动批量截图，支持延迟加载', price: '¥19', tag: '自动化' },
          ].map((p, i) => (
            <div key={i} style={{ background: '#1a1a1a', borderRadius: '12px', overflow: 'hidden', border: '1px solid #333' }}>
              <div style={{ height: '120px', background: 'linear-gradient(135deg, #1a1a1a, #2a2a2a)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px' }}>📁</div>
              <div style={{ padding: '20px' }}>
                <h3 style={{ marginBottom: '10px' }}>{p.name}</h3>
                <p style={{ color: '#888', fontSize: '14px', marginBottom: '15px' }}>{p.desc}</p>
                <div style={{ marginBottom: '15px' }}>
                  <span style={{ display: 'inline-block', padding: '4px 12px', background: '#333', borderRadius: '20px', fontSize: '12px', marginRight: '8px' }}>{p.tag}</span>
                </div>
                <div style={{ fontSize: '24px', color: '#10b981', fontWeight: 'bold' }}>{p.price}</div>
                <a href="#" style={{ display: 'block', textAlign: 'center', marginTop: '15px', padding: '10px', background: '#10b981', color: '#fff', textDecoration: 'none', borderRadius: '8px' }}>
                  {p.price === '免费' ? '获取' : '购买'}
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer style={{ textAlign: 'center', padding: '40px', color: '#666', borderTop: '1px solid #333', marginTop: '60px' }}>
        <p>© 2026 ScriptStore - 让开发更高效</p>
      </footer>
    </div>
  );
}
