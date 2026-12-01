// Minimal stand-ins for the Framer runtime APIs used by LiquidGlassButtons.
export const ControlType = new Proxy({}, { get: (_, k) => String(k) });
export const addPropertyControls = () => {};
export const useIsStaticRenderer = () => false;
