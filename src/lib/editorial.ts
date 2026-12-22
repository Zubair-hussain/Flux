export const pages = {
  about: {
    title: "About Flexdow",
    seoTitle: "About Flexdow, the free online video downloader",
    description:
      "What Flexdow does, how it saves public videos in their original quality, which platforms it supports, what its limits are and who runs it.",
    sections: [
      [
        "What Flexdow does",
        "Flexdow is a free video downloader. Paste a public video link and it shows the resolutions that source really offers, then saves the one you pick. Use it on this website, or run the free command on your own computer. The open-source project behind it is called Flux and is built with Next.js, yt-dlp, and FFmpeg.",
      ],
      [
        "What quality means",
        "4K and 8K appear only when supported formats exist. Flexdow does not upscale video. Portrait videos are classified by their shorter dimension, so a 1080×1920 clip counts as 1080p.",
      ],
      [
        "What we have tested",
        "Our checks cover URL validation, download jobs, portrait formats, and browser interactions. A Blender YouTube sample completed a download with audio on a local computer. Results for other platforms vary with login requirements and platform changes.",
      ],
      [
        "Supported platforms",
        "Flexdow recognises links from YouTube, TikTok, Instagram, Reddit, X, LinkedIn, Twitch, Vimeo, Facebook, Dailymotion, Pinterest, Streamable, and Loom. Each platform decides what is reachable without an account, and the same platform can allow one video and block another. Some, such as Reddit and Vimeo, increasingly require sign-in, and Flexdow deliberately does not import login cookies. YouTube blocks cloud servers, so YouTube videos are saved with the free command on your own computer.",
      ],
      [
        "How a download works",
        "Flexdow first asks yt-dlp for the video’s metadata without downloading media. It checks the title, flags, and age rating against the content policy, then lists the real source resolutions. When you start a download, the best video and audio streams at that resolution are fetched and merged by FFmpeg into one file. On this website the file is prepared on our server and deleted shortly after. With the command, it goes straight to your own computer.",
      ],
      [
        "Tools for browsers and AI agents",
        "A Chrome extension sends the current tab to the locally installed app without needing history or page access permissions. An MCP server lets assistants such as Claude inspect a link, start a download, and check its status through the same local API and safety rules.",
      ],
      [
        "Who runs Flexdow",
        "Flexdow is built and operated by Zubair Hussain (zubairhussain.xyz). Questions, feedback, and requests can be sent to hello@zubairhussain.xyz.",
      ],
    ],
  },
  privacy: {
    title: "Privacy policy",
    seoTitle: "Privacy policy: how Flexdow handles your data",
    description:
      "What Flexdow processes when you download a video, how long files are kept, and how advertising and outside services are involved.",
    sections: [
      [
        "Information processed",
        "Flexdow processes the video links you submit, source metadata, downloaded files, and job status. If you run the app on your own computer, records and files stay in its downloads folder until you remove them.",
      ],
      [
        "External services",
        "Inspecting or downloading a video sends requests to the source platform and its media servers. Those services can receive the server IP address and request information, or your own IP address when you use the command. Blog articles are read from Google's Blogger service, and some blog images load directly from Google's servers.",
      ],
      [
        "Downloads on this website",
        "When this website's download box is available, the video link you submit and your IP address are processed to fetch the video and to limit abuse. The finished file is stored temporarily on the server, about one hour by default, and then deleted. We do not keep copies, build profiles, or ask you to sign in. The hosting provider may keep operational logs. If you prefer that nothing passes through a server, use the flux command on your own computer.",
      ],
      [
        "Advertising",
        "This website uses Google AdSense. Google and its partners can receive device, network, and cookie information and may use cookies to show ads based on your visits to this and other websites, subject to the consent choices that apply to you. You can turn off personalised ads at adssettings.google.com. Flexdow itself includes no analytics integration, and fonts are served from this website.",
      ],
      [
        "Contact and requests",
        "This site is operated by Zubair Hussain. For privacy questions or requests about your information, email hello@zubairhussain.xyz and we will respond as soon as practical.",
      ],
    ],
  },
  cookies: {
    title: "Cookie policy",
    seoTitle: "Cookie policy: storage and ads",
    description:
      "Which cookies and browser storage Flexdow uses, what Google AdSense may set, and how to control or clear them in your browser.",
    sections: [
      [
        "Browser storage we use",
        "Interface state is held in browser memory. If the website’s download box is available, your browser’s local storage remembers the random IDs of your recent downloads so you can find them again. It holds no personal data and you can clear it in your browser settings.",
      ],
      [
        "Advertising cookies",
        "This website uses Google AdSense. Google and its partners may use cookies or local storage for advertising, measurement, and fraud prevention, subject to the consent choices that apply to you. You can turn off personalised ads at adssettings.google.com.",
      ],
      [
        "Hosting and other websites",
        "This website runs on Cloudflare, which may set security cookies to protect it from abuse. Opening a source video or another outside link takes you to a website where its own cookie policy applies.",
      ],
      [
        "Your controls",
        "You can manage site cookies and storage in browser settings. Questions about cookies can be sent to hello@zubairhussain.xyz.",
      ],
    ],
  },
  terms: {
    title: "Terms of use",
    seoTitle: "Terms of use for the video downloader",
    description:
      "The rules for using Flexdow: download only what you own or may save, respect the website limits, and know what is not guaranteed.",
    sections: [
      [
        "Permission to download",
        "Use Flexdow only for media you own or have permission to save. Respect applicable law and the source platform’s terms. A publicly visible video does not automatically grant reuse rights.",
      ],
      [
        "Prohibited use",
        "Do not use Flexdow for sexual content, unlawful material, bypassing DRM, circumventing access controls, or violating another person’s privacy or intellectual property rights.",
      ],
      [
        "Website downloads and limits",
        "The website's download box is offered as a convenience with limits on video length, file size, resolution, and how many downloads one network can start per hour. Do not try to get around these limits, overload the service, or use it for automated bulk downloading. We may block abusive traffic and refuse any link. For larger or more frequent downloads, run the free command on your own computer.",
      ],
      [
        "Availability and quality",
        "Source availability, formats, speed, and platform compatibility can change. Flexdow cannot guarantee a download or a particular resolution. Keep independent copies of important files.",
      ],
      [
        "Operator and contact",
        "Flexdow is operated by Zubair Hussain. Contact: hello@zubairhussain.xyz.",
      ],
    ],
  },
  copyright: {
    title: "Copyright and removal requests",
    seoTitle: "Copyright and removal requests",
    description:
      "How to report a copyright concern about content published on Flexdow, what to include in the report and where to send it.",
    sections: [
      [
        "Creator rights",
        "Creators retain rights in their videos. Flexdow does not grant a license to third-party content and does not publish the videos people download.",
      ],
      [
        "Report website content",
        "For content published on this website, provide the affected page URL, identification of your work, your contact details, and a clear description of the concern.",
      ],
      [
        "How to report",
        "Send reports to hello@zubairhussain.xyz with the subject line “Copyright”. This site does not claim to have a registered DMCA agent or a statutory takedown process.",
      ],
      [
        "Videos on other platforms",
        "Flexdow does not host the videos on YouTube, TikTok, Instagram or other platforms. Reports about a video published there should be sent to that platform.",
      ],
    ],
  },
  "content-policy": {
    title: "Content and editorial policy",
    seoTitle: "Content and editorial policy",
    description:
      "What Flexdow refuses to download, the limits of its metadata filter, and the standards its guides and blog articles follow.",
    sections: [
      [
        "Restricted downloads",
        "Flexdow blocks sexual terms in URLs and source metadata, NSFW flags, and age-restricted sources. It does not provide a visual moderation guarantee. Misleading or missing metadata can evade this filter.",
      ],
      [
        "Useful publishing",
        "Blog posts should answer real questions with reproducible steps, original examples, and verifiable sources. We do not publish bulk keyword variants, fabricated reviews, or invented author credentials.",
      ],
      [
        "AI assistance and review",
        "AI-assisted drafts require human factual review before publication.",
      ],
      [
        "Corrections",
        "Posts carry genuine author and review details, keep their original publication dates, and explain material corrections. Report errors to hello@zubairhussain.xyz.",
      ],
    ],
  },
} as const;
