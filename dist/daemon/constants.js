// Default service labels (for backward compatibility and when no profile specified)
export const GATEWAY_LAUNCH_AGENT_LABEL = "com.leonagent.gateway";
export const GATEWAY_SYSTEMD_SERVICE_NAME = "leonagent-gateway";
export const GATEWAY_WINDOWS_TASK_NAME = "LeonAgent Gateway";
export const GATEWAY_SERVICE_MARKER = "leonagent";
export const GATEWAY_SERVICE_KIND = "gateway";
export const NODE_LAUNCH_AGENT_LABEL = "com.leonagent.node";
export const NODE_SYSTEMD_SERVICE_NAME = "leonagent-node";
export const NODE_WINDOWS_TASK_NAME = "LeonAgent Node";
export const NODE_SERVICE_MARKER = "leonagent";
export const NODE_SERVICE_KIND = "node";
export const NODE_WINDOWS_TASK_SCRIPT_NAME = "node.cmd";
export const LEGACY_GATEWAY_LAUNCH_AGENT_LABELS = ["com.steipete.leonagent.gateway"];
export const LEGACY_GATEWAY_SYSTEMD_SERVICE_NAMES = [];
export const LEGACY_GATEWAY_WINDOWS_TASK_NAMES = [];
export function normalizeGatewayProfile(profile) {
    const trimmed = profile?.trim();
    if (!trimmed || trimmed.toLowerCase() === "default")
        return null;
    return trimmed;
}
export function resolveGatewayProfileSuffix(profile) {
    const normalized = normalizeGatewayProfile(profile);
    return normalized ? `-${normalized}` : "";
}
export function resolveGatewayLaunchAgentLabel(profile) {
    const normalized = normalizeGatewayProfile(profile);
    if (!normalized) {
        return GATEWAY_LAUNCH_AGENT_LABEL;
    }
    return `com.leonagent.${normalized}`;
}
export function resolveGatewaySystemdServiceName(profile) {
    const suffix = resolveGatewayProfileSuffix(profile);
    if (!suffix)
        return GATEWAY_SYSTEMD_SERVICE_NAME;
    return `leonagent-gateway${suffix}`;
}
export function resolveGatewayWindowsTaskName(profile) {
    const normalized = normalizeGatewayProfile(profile);
    if (!normalized)
        return GATEWAY_WINDOWS_TASK_NAME;
    return `LeonAgent Gateway (${normalized})`;
}
export function formatGatewayServiceDescription(params) {
    const profile = normalizeGatewayProfile(params?.profile);
    const version = params?.version?.trim();
    const parts = [];
    if (profile)
        parts.push(`profile: ${profile}`);
    if (version)
        parts.push(`v${version}`);
    if (parts.length === 0)
        return "LeonAgent Gateway";
    return `LeonAgent Gateway (${parts.join(", ")})`;
}
export function resolveNodeLaunchAgentLabel() {
    return NODE_LAUNCH_AGENT_LABEL;
}
export function resolveNodeSystemdServiceName() {
    return NODE_SYSTEMD_SERVICE_NAME;
}
export function resolveNodeWindowsTaskName() {
    return NODE_WINDOWS_TASK_NAME;
}
export function formatNodeServiceDescription(params) {
    const version = params?.version?.trim();
    if (!version)
        return "LeonAgent Node Host";
    return `LeonAgent Node Host (v${version})`;
}
