# Engineering basis — R1

## Product architecture

The platform uses one shared safe-audio protocol and two separate physical products. The headphones use controlled disassembly at oversized keyed joints. The learning buds use a retained one-piece neckband architecture because detachable structural parts would be inappropriate at earbud scale.

VexSpark™ owns learner-facing narration and interaction. The 4P3X AI™ Safety Agent owns accessory authentication, acoustic exposure, privacy, hardware integrity, policy enforcement, protective intervention and audit events.

## Screening equations

### Drop energy

`E = mgh`

The displayed mean stopping force uses `F_mean ≈ E / s`, where `s` is an assumed effective stopping distance. It is an energy-equivalent average, not the true peak force. Peak acceleration and component stress require instrumented impact pulses, nonlinear material curves, contact modelling and physical correlation.

### Safe-listening allowance

The sensitive-user reference is modelled as 75 dBA for 40 hours per seven days with a 3 dB exchange rate:

`T(L) = 40 × 2^((75 − L)/3)` hours

`Dose = weekly listening time / T(L)`

Final exposure calculation requires per-unit electroacoustic calibration and measured output behaviour across fit, content and codec conditions.

### Battery runtime

`Nominal energy = nominal cell voltage × capacity`

`Runtime = nominal energy × usable-energy factor / average system power`

Cold temperature, ageing, charge reserve, peak radio current, cell protection and thermal limits remain detailed-design inputs.

## Initial verification matrix

| Area | Design input | Verification route |
| --- | --- | --- |
| Safe listening | ITU-T H.870 (V2) architecture | HATS/coupler correlation and EN 50332 methods |
| Product safeguards | IEC 62368-1 family | Hazard-based safety review and laboratory assessment |
| Lithium system | IEC 62133-2:2017+A1:2021 | Qualified cell/pack reports and product-level abuse tests |
| Transport | UN Manual 38.3, Rev.8 + Amend.1 baseline | Valid test summary for selected cell/pack configuration |
| Impact | IEC 60068-2-27 / IEC 60068-2-31 plus custom school abuse | Instrumented drops and post-test functional checks |
| Ingress | IEC 60529 | Claimed IP-code laboratory test after enclosure freeze |
| Bluetooth radio | UK RER / applicable ETSI standards | RF, EMC, spectrum and documentation assessment |
| Child use | Applicable general product/toy classification | Legal classification, risk assessment and age grading |
| Materials | UK/EU RoHS, REACH and skin-contact review | Supplier declarations plus targeted chemical testing |

Exact applicable editions and designated/harmonised status must be frozen with an accredited test laboratory immediately before design freeze.

## Official source baseline

Checked 19 July 2026. These links establish the R1 research baseline; they are not certificates or a substitute for a market-specific conformity plan.

- [ITU-T H.870 (V2), Guidelines for safe listening devices/systems](https://www.itu.int/epublications/zh/publication/itu-t-h-870-v2-2022-03-guidelines-for-safe-listening-devices-systems/en)
- [IEC 62368-1:2023, AV/ICT equipment safety requirements](https://webstore.iec.ch/en/publication/69308)
- [IEC 62133-2:2017+A1:2021, portable lithium-system safety](https://webstore.iec.ch/en/publication/70017)
- [IEC 60068-2-31:2008, rough-handling shock testing](https://webstore.iec.ch/en/publication/516)
- [UN Manual of Tests and Criteria, Revision 8 and Amendment 1](https://unece.org/transport/dangerous-goods/rev8-files)
- [UK Radio Equipment Regulations 2017 guidance](https://www.gov.uk/government/publications/radio-equipment-regulations-2017)

The product's legal classification, age grading, market, radio/cybersecurity obligations and designated or harmonised standards must be confirmed by competent specialists before requirements freeze.
