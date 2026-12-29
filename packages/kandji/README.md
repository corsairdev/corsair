# @corsair-dev/kandji

Review Kandji (Iru) device inventory, security settings, threat detections and vulnerability reports. Request device lock, restart, shutdown or erasure.

## Install

```bash
pnpm add @corsair-dev/kandji
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `blueprints.get` | `kandji.api.blueprints.get` | `read` | Read blueprint name and identifier |
| `blueprints.list` | `kandji.api.blueprints.list` | `read` | List blueprints |
| `devices.apps` | `kandji.api.devices.apps` | `read` | List installed applications |
| `devices.details` | `kandji.api.devices.details` | `read` | Read general device details |
| `devices.erase` | `kandji.api.devices.erase` | `destructive` | Permanently erase a device with an optional six-digit PIN |
| `devices.get` | `kandji.api.devices.get` | `read` | Read device inventory |
| `devices.library` | `kandji.api.devices.library` | `read` | List library item status |
| `devices.list` | `kandji.api.devices.list` | `read` | List managed devices |
| `devices.lock` | `kandji.api.devices.lock` | `destructive` | Lock a device and discard the unlock PIN |
| `devices.lostMode` | `kandji.api.devices.lostMode` | `read` | Check Lost Mode status |
| `devices.parameters` | `kandji.api.devices.parameters` | `read` | List device parameter status |
| `devices.restart` | `kandji.api.devices.restart` | `destructive` | Request a device restart |
| `devices.shutdown` | `kandji.api.devices.shutdown` | `destructive` | Request a device shutdown |
| `devices.status` | `kandji.api.devices.status` | `read` | Review device compliance |
| `findings.detections` | `kandji.api.findings.detections` | `read` | List vulnerability detections for managed devices |
| `findings.devices` | `kandji.api.findings.devices` | `read` | Review affected devices |
| `findings.get` | `kandji.api.findings.get` | `read` | Read a recorded vulnerability by CVE |
| `findings.list` | `kandji.api.findings.list` | `read` | List recorded vulnerabilities |
| `findings.software` | `kandji.api.findings.software` | `read` | Review affected software |
| `prism.applications` | `kandji.api.prism.applications` | `read` | Review fleet apps |
| `prism.fileVault` | `kandji.api.prism.fileVault` | `read` | Review fleet filevault |
| `prism.firewall` | `kandji.api.prism.firewall` | `read` | Review fleet application firewall |
| `prism.gatekeeper` | `kandji.api.prism.gatekeeper` | `read` | Review fleet gatekeeper and xprotect |
| `prism.hardware` | `kandji.api.prism.hardware` | `read` | Review fleet device information |
| `tags.list` | `kandji.api.tags.list` | `read` | List device tags |
| `threats.behavioral` | `kandji.api.threats.behavioral` | `read` | List behavioral detections |
| `threats.list` | `kandji.api.threats.list` | `read` | List threat details |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/kandji

## License

Apache-2.0
