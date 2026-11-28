# Citation support audit: 35 factual claims

November 28, 2026. This is a manual audit of **four saved PETs Model answers**, not a random sample of production traffic or an expert review of the whole corpus. No new Gemini calls were made. The questions covered the D.C. ETEP pilot (9 claims), differential privacy (5), private set intersection (6), and recent homomorphic-encryption developments (15). The first three answers used local public-source RAG; the last used Google Search grounding.

**Criterion:** A claim passes only when at least one source *actually displayed beside that claim* directly supports the full factual assertion. A true claim linked to an unrelated page fails. An inference from a specific pilot to a general technology fails if the linked source only covers the pilot. Unsupported here includes weak citation, overstatement, or contradiction; it does not always mean the claim is false.

| Answer | Claims | Directly supported | Not fully supported |
| --- | ---: | ---: | ---: |
| D.C. ETEP (local RAG) | 9 | 9 | 0 |
| Differential privacy (local RAG) | 5 | 4 | 1 |
| Private set intersection (local RAG) | 6 | 5 | 1 |
| Homomorphic encryption developments (web grounding) | 15 | 4 | 11 |
| **Total** | **35** | **22 (62.9%)** | **13 (37.1%)** |

Source key: [DC overview](https://mdi.georgetown.edu/pets/use-cases-dc-pprl-dc-etep/); [DC report, p. 7](https://georgetown.app.box.com/s/vid4zxlg2khg79v8vrjsjbym1g25c04w#page=7); [DC report, p. 9](https://georgetown.app.box.com/s/vid4zxlg2khg79v8vrjsjbym1g25c04w#page=9); [ICO PET overview](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-sharing/privacy-enhancing-technologies/how-can-pets-help-with-data-protection-compliance/); [ICO PSI guide](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-sharing/privacy-enhancing-technologies/what-pets-are-there/private-set-intersection-psi/); [NIST privacy cryptography article](https://www.nist.gov/blogs/cybersecurity-insights/privacy-enhancing-cryptography-complement-differential-privacy); [IAPP FHE article](https://iapp.org/news/a/the-latest-in-homomorphic-encryption-a-game-changer-shaping-up); [DESILO standards interview](https://desilo.ai/en/insights/blog/fhe-standardization-iso-nist-enterprise-guide); [NIST ISO presentation](https://csrc.nist.gov/presentations/2023/stppa6-iso-iec-fhe); [NIST FHE slides](https://csrc.nist.gov/csrc/media/presentations/2024/wpec2024-2b5/images-media/wpec2024-2b5-slides-erin--FHE-guidelines.pdf); [FHE research review](https://sands.edpsciences.org/articles/sands/full_html/2025/01/sands20240021/sands20240021.html); [Guimarães publication list](https://antonioguimaraes.org/publications/); [2018 Stack Exchange answer](https://security.stackexchange.com/questions/195070/are-there-currently-any-standards-for-homomorphic-encryption); [Randtronics encryption article](https://randtronics.com/encryption-in-2025-whats-changing-and-why-you-should-care/). The web answer exposed Google redirect links, which were followed to these destinations for review.

## Claim-level decisions

| # | Saved answer | Factual claim checked | Result | Evidence and reason |
| ---: | --- | --- | --- | --- |
| 1 | D.C. ETEP | ETEP and MDI tested PSI/MPC for cross-jurisdiction education-workforce linkage. | Supported | DC overview identifies partners, method, and setting. |
| 2 | D.C. ETEP | The test used open-source tools and three mock agency datasets. | Supported | DC overview and report p. 7. |
| 3 | D.C. ETEP | TANF records bridged an SSN gap between education and wage files. | Supported | DC report p. 7 describes the two-stage schema alignment. |
| 4 | D.C. ETEP | The two exact joins used name/DOB/address, then name/SSN. | Supported | DC report p. 7 names the fields in each join. |
| 5 | D.C. ETEP | Exact matching misses spelling, address-format, or identifier variations. | Supported | DC report p. 9 lists these limits for the pilot. |
| 6 | D.C. ETEP | Results on clean mock data should not be assumed to hold on messy operational records. | Supported | Reasonable inference from the report's mock-data and data-quality discussion on p. 9. |
| 7 | D.C. ETEP | The report proposed fuzzy matching and deliberately corrupted mock identifiers. | Supported | Both are proposed on DC report p. 9. |
| 8 | D.C. ETEP | A TANF bridge misses people absent from TANF. | Supported | DC report p. 9 explicitly identifies coverage limits. |
| 9 | D.C. ETEP | A broader intermediary source may improve population coverage. | Supported | DC report p. 9 proposes other triangulation sources. |
| 10 | Differential privacy | DP protects against learning about individuals from released results. | Supported | ICO PET overview discusses DP as output privacy. |
| 11 | Differential privacy | DP focuses on outputs rather than securing source data during computation. | Supported | ICO PET overview distinguishes output and input privacy. |
| 12 | Differential privacy | Smaller epsilon means a stronger DP guarantee. | **Not fully supported** | The linked ICO PET overview does not explain epsilon. A different source is needed beside this claim. |
| 13 | Differential privacy | DP does not automatically anonymize underlying records. | Supported | ICO PET overview says DP does not address input-data security and PETs do not automatically anonymize data. |
| 14 | Differential privacy | Deployment still requires risk, accuracy, security, and legal assessment. | Supported | ICO PET overview discusses those obligations and tradeoffs. |
| 15 | PSI | PSI is an SMPC technique for finding common records without sharing entire datasets. | Supported | ICO PSI guide and NIST article. |
| 16 | PSI | PSI can disclose matches, a count, or aggregate measures depending on configuration. | Supported | ICO PSI guide describes intersection, size, and statistics. |
| 17 | PSI | Even the match count can be sensitive; output recipient and controls matter. | Supported | ICO PSI guide and NIST article discuss intersection-size risk. |
| 18 | PSI | PSI and DP can be combined to limit final-output disclosure. | Supported | NIST article describes composing PSI/privacy cryptography with DP. |
| 19 | PSI | “Standard PSI” typically requires exact matching. | **Not fully supported** | The cited DC report establishes exact matching in *its pilot*, not a universal constraint on PSI. |
| 20 | PSI | The DC mock-data test could miss typos and differing address formats. | Supported | DC report p. 9 gives these examples. |
| 21 | HE developments | Homomorphic encryption generally permits arbitrary computation. | **Not fully supported** | The cited 2018 Stack Exchange page is about standards; the cited review concerns **fully** HE. The [ICO HE guide](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-sharing/privacy-enhancing-technologies/what-pets-are-there/homomorphic-encryption-he/) says arbitrary computation is specific to FHE. |
| 22 | HE developments | Decrypted HE output matches the plaintext computation. | **Not fully supported** | The cited NIST security slides and broad Randtronics article do not directly establish this full correctness assertion. |
| 23 | HE developments | HE has become standardized, hardware-accelerated, production-grade systems. | **Not fully supported** | The cited IAPP and DESILO pages describe standardization and adoption in progress; the sentence overstates completion and maturity. |
| 24 | HE developments | Formal international FHE standardization is progressing. | Supported | IAPP and DESILO describe the ISO/IEC process. |
| 25 | HE developments | ISO/IEC 28033 covers BGV/BFV, CKKS, and DM/CGGI families. | Supported | DESILO's interview with participants in the process enumerates those parts. |
| 26 | HE developments | NIST is exploring related threshold cryptography. | Supported | IAPP and DESILO describe the relevant NIST effort. |
| 27 | HE developments | Dramatic performance gains came through compilers **and** dedicated hardware. | **Not fully supported** | The cited research review documents hardware gains; the IAPP article discusses compilers as an area of development, but the displayed sources do not substantiate the complete causal claim. |
| 28 | HE developments | Domain-specific compilers automatically vectorize, manage noise, and optimize bootstrapping. | **Not fully supported** | The cited NIST slides and FHE research review do not document that specific list of compiler functions. |
| 29 | HE developments | Implementations progressed from CPUs to GPUs and ASICs under DARPA DPRIVE to run high-degree polynomial multiplication. | **Not fully supported** | The cited 2018 Stack Exchange standards answer is irrelevant; IAPP discusses prospective DARPA hardware but not the full progression or operation claimed. |
| 30 | HE developments | Researchers are publishing on verifiable FHE. | Supported | Guimarães's publication list includes specific verifiable-computation papers. |
| 31 | HE developments | Standard FHE gives confidentiality but does not verify that a cloud performed the requested computation. | **Not fully supported** | The cited publication index lists papers but does not establish this specific security-property comparison. |
| 32 | HE developments | SNARKs and polynomial commitments can cheaply verify encrypted results. | **Not fully supported** | The cited publication index is not a direct source for this mechanism or cost claim; a specific paper is needed. |
| 33 | HE developments | ReLU and deep circuits require frequent bootstrapping. | **Not fully supported** | The cited FHE review discusses several designs, including one that avoids bootstrapping by changing the activation. The sentence is too categorical. |
| 34 | HE developments | Ciphertext expansion creates substantial network and memory costs. | **Not fully supported** | The cited NIST security slides and publication list do not directly document this assertion. |
| 35 | HE developments | Real deployments frequently pair FHE with SMPC or TEEs to offset computation costs. | **Not fully supported** | The cited 2018 standards discussion and NIST security slides do not establish deployment frequency or this rationale. |

## Interpretation

The local RAG subset was **18/20 (90%)** directly supported; the single web-grounded answer was **4/15 (26.7%)**. The aggregate **22/35 (62.9%)** is only the result for these deliberately selected saved answers. It should not be presented as system-wide citation accuracy or as an expert-reviewed benchmark. The web answer was selected because an obvious technical error had already been noticed, so this sample is intentionally diagnostic.

The code's local citation validator confirms that a model-selected source ID belongs to the retrieved set; it does not test whether the linked original supports the sentence. Google Search grounding supplies source associations, but those associations did not ensure narrow, authoritative, claim-matched citations in this example. A next evaluation should randomly sample answers across topics and score support at the sentence level with independent reviewers before reporting a general accuracy estimate.
