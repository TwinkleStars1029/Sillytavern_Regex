import { worldInfoInterfacePanels, type WorldInfoInterfacePanel } from "@/content/sillytavern/world-info-interface-guide";
import { SetupScreenshot } from "./SetupScreenshot";

export function SillyTavernWorldInfoPanel({ panel, open = true }: { panel: WorldInfoInterfacePanel; open?: boolean }) {
  return <details className="sillytavern-interface-panel" id={panel.id} open={open}>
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
  </details>;
}

export function SillyTavernWorldInfoGuide() {
  return <section className="sillytavern-interface-guide" aria-labelledby="world-info-interface-title">
    <header className="sillytavern-interface-heading">
      <p className="eyebrow">World Info UI orientation</p>
      <h2 id="world-info-interface-title">SillyTavern 世界書介面介紹</h2>
      <p>先建立世界書的畫面地圖，再跟著流程建立條目。圖片以 1.18.0 繁體中文介面為基準；版本更新後請依英文功能名稱核對。</p>
    </header>
    <div className="sillytavern-interface-panels">
      {worldInfoInterfacePanels.map((panel, index) => <SillyTavernWorldInfoPanel panel={panel} open={index === 0} key={panel.id} />)}
    </div>
    <p className="sillytavern-interface-next"><a href="#五分鐘建立第一筆條目">下一步：跟著建立第一筆世界書條目 →</a></p>
  </section>;
}
