import type { StoryMeta } from "../types";
import { CallControlBarDemo } from "../molecules/CallControlBarDemo";

const story: StoryMeta = {
  id: "call-control-bar",
  order: 420,
  title: "CallControlBar",
  group: "Moléculas",
  status: "validation",
  category: "action",
  contractFile: "contratos/call-control-bar.contract.json",
  dependencies: ["Icon", "Popover", "Switch"],
  tokensSummary: ["semantic.surface-inverse/action-destructive/action-destructive-hover/text-inverse/action-secondary", "structural.radius-full/radius-2xs/focus-width/space-xs/p/xp/icon-size-md/pequeno"],
  description: "Fileira de botões circulares pra controlar videochamada — encerrar (sempre vermelho, sem toggle), microfone e câmera (troca de ícone conforme ligado/mudo + chevron adjacente opcional, formando uma cápsula única, pra escolher dispositivo via Popover tone='dark') e configurações (Popover tone='dark' com alto-falante + desfoque de fundo, opcional). 100% controlado, sem confirmação embutida no onHangUp.",
  code: `<CallControlBar
  micOn={micOn} onToggleMic={() => setMicOn(v => !v)} micDevices={mics} selectedMicDeviceId={micId} onSelectMicDevice={setMicId}
  cameraOn={cameraOn} onToggleCamera={() => setCameraOn(v => !v)} cameraDevices={cams} selectedCameraDeviceId={camId} onSelectCameraDevice={setCamId}
  onHangUp={encerrarChamada}
  speakerDevices={speakers} selectedSpeakerDeviceId={spkId} onSelectSpeakerDevice={setSpkId}
  backgroundBlurEnabled={blur} onToggleBackgroundBlur={() => setBlur(v => !v)}
/>`,
  previewAsCards: true,
  Demo: CallControlBarDemo,
};

export default story;
