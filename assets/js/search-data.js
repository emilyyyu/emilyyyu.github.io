// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-research",
          title: "research",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "Authorship in many of the papers is alphabetical.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-service",
          title: "service",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/service/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-veritas-leiden",
          title: "Veritas@Leiden",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/team/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-i-will-be-attending-cav-25-this-summer-see-you-in-croatia",
          title: 'I will be attending CAV’25 this summer. See you in Croatia!',
          description: "",
          section: "News",},{id: "news-i-got-the-fwf-esprit-fellowship-from-the-austrian-science-fund-sparkles",
          title: 'I got the FWF Esprit fellowship from the Austrian Science Fund. :sparkles:',
          description: "",
          section: "News",},{id: "news-our-paper-titled-logic-gate-neural-networks-are-good-for-verification-received-the-darpa-award-at-neus",
          title: 'Our paper, titled “Logic Gate Neural Networks are Good for Verification”, received the...',
          description: "",
          section: "News",},{id: "news-our-paper-formal-verification-of-neural-certificates-done-dynamically-was-accepted-to-rv-2025-hope-to-see-you-in-graz",
          title: 'Our paper, “Formal Verification of Neural Certificates Done Dynamically”, was accepted to RV...',
          description: "",
          section: "News",},{id: "news-our-paper-introducing-certificates-to-the-hardware-model-checking-competition-received-the-distinguished-paper-award-at-cav",
          title: 'Our paper, “Introducing Certificates to the Hardware Model Checking Competition”, received the Distinguished...',
          description: "",
          section: "News",},{id: "news-looking-forward-to-give-an-invited-talk-at-tu-delft-on-19-november-2025",
          title: 'Looking forward to give an invited talk at TU Delft, on 19 November...',
          description: "",
          section: "News",},{id: "news-looking-forward-to-give-an-invited-talk-at-ieee-women-in-circuits-and-systems-young-professionals-wicas-yp-symposium-which-will-be-held-on-26-november-2025-in-leiden",
          title: 'Looking forward to give an invited talk at IEEE Women in Circuits and...',
          description: "",
          section: "News",},{id: "news-two-papers-accepted-to-fm-2026",
          title: 'Two papers accepted to FM 2026!',
          description: "",
          section: "News",},{id: "news-i-will-be-giving-a-keynote-talk-at-the-dutch-formal-methods-day",
          title: 'I will be giving a keynote talk at the Dutch Formal Methods Day!...',
          description: "",
          section: "News",},{id: "news-i-will-be-giving-a-series-of-6-lectures-at-the-setss-spring-school-2026",
          title: 'I will be giving a series of 6 lectures at the SETSS spring...',
          description: "",
          section: "News",},{id: "news-two-papers-accepted-at-floc-2026-looking-forward-to-seeing-you-in-lisbon",
          title: 'Two papers accepted at FLOC 2026. Looking forward to seeing you in Lisbon!...',
          description: "",
          section: "News",},{id: "news-i-will-give-a-lecture-at-the-upcoming-ipa-fall-days-a-dutch-phd-school-that-i-help-organize-in-november-the-lecture-will-be-on-formal-methods-and-ai",
          title: 'I will give a lecture at the upcoming IPA Fall Days, a dutch...',
          description: "",
          section: "News",},{id: "news-i-have-been-awarded-an-nwo-veni-grant-to-support-my-research-on-certification-for-infinite-state-systems-for-the-next-few-years",
          title: 'I have been awarded an NWO Veni grant to support my research on...',
          description: "",
          section: "News",},{id: "news-our-cav-2026-paper-liveness-proofs-for-hardware-model-checking-received-the-distinguished-paper-award-looking-forward-to-presenting-this-work-in-lisbon",
          title: 'Our CAV 2026 paper, “Liveness Proofs for Hardware Model Checking”, received the Distinguished...',
          description: "",
          section: "News",},{id: "news-our-principles-of-certification-workshop-co-located-with-cav-2027-in-amsterdam-now-has-a-website",
          title: 'Our Principles of Certification workshop, co-located with CAV 2027 in Amsterdam, now has...',
          description: "",
          section: "News",},{id: "news-i-will-serve-as-co-chair-for-spin-2027-co-located-in-copenhagen-with-etaps-2027",
          title: 'I will serve as co-chair for SPIN 2027, co-located in Copenhagen with ETAPS...',
          description: "",
          section: "News",},{id: "news-our-paper-zk-hmc-certifying-sequential-circuit-safety-in-zero-knowledge-was-accepted-to-date-2027",
          title: 'Our paper, “ZK-HMC: Certifying Sequential Circuit Safety in Zero Knowledge”, was accepted to...',
          description: "",
          section: "News",},{id: "news-i-m-really-happy-to-share-that-our-paper-runtime-monitoring-of-supermartingale-certificates-just-got-accepted-to-iclr-2027",
          title: 'I’m really happy to share that our paper, “Runtime Monitoring of Supermartingale Certificates”,...',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%7A.%79%75@%6C%69%61%63%73.%6C%65%69%64%65%6E%75%6E%69%76.%6E%6C", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-4993-773X", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=SGaveVMAAAAJ", "_blank");
        },
      },];
