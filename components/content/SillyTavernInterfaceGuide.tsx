import { sillyTavernInterfacePanels } from "@/content/sillytavern/interface-guide";
import { SetupScreenshot } from "./SetupScreenshot";

export function SillyTavernInterfaceGuide() {
  return <section className="sillytavern-interface-guide" aria-labelledby="sillytavern-interface-title">
    <header className="sillytavern-interface-heading">
      <p className="eyebrow">UI orientation</p>
      <h2 id="sillytavern-interface-title">SillyTavern Regex 介面介紹</h2>
      <p>先建立介面方位感，再跟著後面的流程設定。展開需要的畫面即可；欄位名稱與位置可能隨版本調整。</p>
    </header>
    <div className="sillytavern-interface-panels">
      {sillyTavernInterfacePanels.map((panel, index) => <details className="sillytavern-interface-panel" id={panel.id} open={index === 0} key={panel.id}>
        <summary>
          <span className="sillytavern-interface-number" aria-hidden="true">{panel.number}</span>
          <span><strong>{panel.title}</strong><small>{panel.outcome}</small></span>
        </summary>
        <div className="sillytavern-interface-content">
          <SetupScreenshot {...panel.screenshot} />
          <ol className="sillytavern-interface-callouts">
            {panel.callouts.map((callout) => <li key={callout.label}>
              <strong>{callout.label}</strong>
              <span>{callout.description}</span>
            </li>)}
          </ol>
        </div>
      </details>)}
    </div>
    <p className="sillytavern-interface-next"><a href="#五分鐘建立第一條規則">下一步：跟著建立第一條規則 →</a></p>
  </section>;
}
