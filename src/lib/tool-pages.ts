// One landing page per platform, each aimed at the exact phrase people search
// ("instagram reels downloader", "tiktok video downloader"...). Every page has
// the working downloader at the top and its own steps and answers below, so
// it is useful on its own rather than a copy of the homepage.
//
// Only platforms that downloaded correctly in our own tests get a page that
// promises a web download. YouTube is listed honestly: it blocks cloud
// servers, so its page points to the free command-line tool.
export type ToolPage = {
  /** Platform id from platforms.ts, used to pick the matching icon. */
  platform: string;
  name: string;
  /** Browser and Google title, under 60 characters. */
  seoTitle: string;
  /** Google description, under 160 characters. */
  description: string;
  keywords: string[];
  kicker: string;
  title: string;
  accent: string;
  lead: string;
  /** Can the website itself download it right now? */
  web: boolean;
  steps: [string, string][];
  faq: [string, string][];
};

export const toolPages: Record<string, ToolPage> = {
  "instagram-reels-downloader": {
    platform: "instagram",
    name: "Instagram",
    seoTitle: "Instagram Reels Downloader – Save Reels in HD Free",
    description:
      "Free Instagram Reels downloader. Paste a public Reel or video link and save it in its original HD quality with sound. No login, no app, no watermark added.",
    keywords: [
      "instagram reels downloader",
      "instagram reel download",
      "download instagram reels",
      "instagram video downloader",
      "save instagram reels",
      "reels downloader hd",
    ],
    kicker: "Instagram Reels downloader",
    title: "Download Instagram Reels.",
    accent: "In original quality.",
    lead: "Paste a public Reel or Instagram video link. Flexdow shows the real quality it was uploaded in and saves it with sound.",
    web: true,
    steps: [
      [
        "Copy the Reel link",
        "In Instagram, tap the share icon (paper plane) on the Reel, then Copy link. On a computer, copy the address from the browser bar.",
      ],
      [
        "Paste it above",
        "Paste the link into the box at the top of this page. Flexdow checks it and lists the qualities the Reel really has.",
      ],
      [
        "Pick a quality and download",
        "Choose the quality and press Download. The Reel is saved as a video file with sound, ready for your phone or computer.",
      ],
    ],
    faq: [
      [
        "Can I download private Instagram Reels?",
        "No. Flexdow only works with public posts and never asks for your Instagram login. Private accounts stay private.",
      ],
      [
        "What quality are downloaded Reels?",
        "The same as the upload. Most Reels are 720p or 1080p in portrait. Flexdow never upscales, so you get the original file quality.",
      ],
      [
        "Does it work on iPhone and Android?",
        "Yes. Open flexdow.xyz in your phone's browser, paste the link and download. No app is needed.",
      ],
      [
        "Is it legal to download Instagram Reels?",
        "Download only your own Reels or videos you have permission to save. Re-posting someone else's video can break copyright and Instagram's terms.",
      ],
    ],
  },
  "tiktok-video-downloader": {
    platform: "tiktok",
    name: "TikTok",
    seoTitle: "TikTok Video Downloader – Save TikTok Videos in HD",
    description:
      "Free TikTok video downloader. Paste a public TikTok link and save the video in 720p or 1080p HD with sound. Works on phone and computer, no app needed.",
    keywords: [
      "tiktok video downloader",
      "tiktok downloader",
      "download tiktok video",
      "save tiktok video",
      "tiktok downloader hd",
    ],
    kicker: "TikTok video downloader",
    title: "Download TikTok videos.",
    accent: "HD, with sound.",
    lead: "Paste a public TikTok link. Flexdow lists the real qualities, usually 720p and 1080p, and saves the video with audio.",
    web: true,
    steps: [
      [
        "Copy the TikTok link",
        "Tap Share on the video, then Copy link. On a computer, copy the address of the video page.",
      ],
      [
        "Paste it above",
        "Paste the link into the box at the top of this page and wait a moment while Flexdow reads the available qualities.",
      ],
      [
        "Download in HD",
        "Pick 1080p when it is offered for the sharpest file, or 720p for a smaller one, then press Download.",
      ],
    ],
    faq: [
      [
        "Does Flexdow remove the TikTok watermark?",
        "Flexdow saves the video file TikTok provides and does not edit it. It is meant for your own videos or ones you may save.",
      ],
      [
        "Why is my TikTok only 720p?",
        "Some videos are only uploaded in 720p. Flexdow lists exactly what TikTok offers and never upscales.",
      ],
      [
        "Can I download TikTok videos on iPhone?",
        "Yes. Open flexdow.xyz in Safari, paste the link and download. The file goes to your Downloads in the Files app.",
      ],
      [
        "Do I need a TikTok account?",
        "No. Public videos download without signing in, and Flexdow never asks for your account.",
      ],
    ],
  },
  "linkedin-video-downloader": {
    platform: "linkedin",
    name: "LinkedIn",
    seoTitle: "LinkedIn Video Downloader – Save Post Videos",
    description:
      "Free LinkedIn video downloader. Paste a public LinkedIn post link and save the video as an MP4 with sound. No login needed, works on any device.",
    keywords: [
      "linkedin video downloader",
      "download linkedin video",
      "save linkedin video",
      "linkedin post video download",
      "linkedin video to mp4",
    ],
    kicker: "LinkedIn video downloader",
    title: "Download LinkedIn videos.",
    accent: "Straight from the post.",
    lead: "Paste the link of a public LinkedIn post with a video. Flexdow finds the video and saves it with sound.",
    web: true,
    steps: [
      [
        "Copy the post link",
        "On the LinkedIn post, open the ⋯ menu and choose Copy link to post.",
      ],
      [
        "Paste it above",
        "Paste the link into the box at the top of this page. Flexdow reads the video in the post.",
      ],
      [
        "Download the video",
        "Press Download to save it as a video file you can keep, edit or present offline.",
      ],
    ],
    faq: [
      [
        "Which LinkedIn videos work?",
        "Videos uploaded directly to a public LinkedIn post. Posts that only share a YouTube or other outside link need that site's own link instead.",
      ],
      [
        "Can I download videos from private LinkedIn posts?",
        "No. Flexdow only reads public posts and never asks for your LinkedIn login.",
      ],
      [
        "What format is the download?",
        "A standard video file with sound that plays on Windows, Mac, iPhone and Android.",
      ],
      [
        "Can I re-post a downloaded LinkedIn video?",
        "Only if it is yours or the owner has agreed. Saving a copy for yourself is different from publishing it again.",
      ],
    ],
  },
  "pinterest-video-downloader": {
    platform: "pinterest",
    name: "Pinterest",
    seoTitle: "Pinterest Video Downloader – Save Pins as MP4",
    description:
      "Free Pinterest video downloader. Paste a Pinterest video pin or pin.it link and save it as an MP4 in up to 1080p HD. No login and no app needed.",
    keywords: [
      "pinterest video downloader",
      "pinterest downloader",
      "download pinterest video",
      "pinterest video to mp4",
      "save pinterest video",
    ],
    kicker: "Pinterest video downloader",
    title: "Download Pinterest videos.",
    accent: "As MP4, up to 1080p.",
    lead: "Paste a Pinterest video pin or a pin.it short link. Flexdow saves the video in the quality it was uploaded in.",
    web: true,
    steps: [
      [
        "Copy the pin link",
        "Open the video pin, tap Share, then Copy link. Short pin.it links work too.",
      ],
      [
        "Paste it above",
        "Paste the link into the box at the top of this page. Flexdow checks that the pin really contains a video.",
      ],
      [
        "Download as MP4",
        "Choose the quality, up to 1080p on most pins, and press Download.",
      ],
    ],
    faq: [
      [
        "Why can't I download some pins?",
        "Image-only pins have no video to save. Flexdow tells you when a pin has no video.",
      ],
      [
        "Do pin.it short links work?",
        "Yes. Paste the pin.it link as it is and Flexdow follows it to the pin.",
      ],
      [
        "What is the highest Pinterest video quality?",
        "Pinterest stores most videos at up to 1080p. Flexdow lists what each pin really has.",
      ],
      [
        "Do I need a Pinterest account?",
        "No. Public pins download without signing in.",
      ],
    ],
  },
  "twitch-clip-downloader": {
    platform: "twitch",
    name: "Twitch",
    seoTitle: "Twitch Clip Downloader – Save Twitch Clips in HD",
    description:
      "Free Twitch clip downloader. Paste a Twitch clip link and save the clip in its original HD quality with sound. No login or software needed.",
    keywords: [
      "twitch clip downloader",
      "download twitch clips",
      "twitch clip download",
      "save twitch clip",
      "twitch clip to mp4",
    ],
    kicker: "Twitch clip downloader",
    title: "Download Twitch clips.",
    accent: "Your best moments, kept.",
    lead: "Paste a Twitch clip link. Flexdow lists the clip's real qualities and saves it with sound.",
    web: true,
    steps: [
      [
        "Copy the clip link",
        "Open the clip on Twitch and copy its address, or use Share and Copy link. Links from clips.twitch.tv work.",
      ],
      [
        "Paste it above",
        "Paste the link into the box at the top of this page to see the qualities the clip has.",
      ],
      [
        "Download the clip",
        "Pick a quality and press Download to save the clip as a video file.",
      ],
    ],
    faq: [
      [
        "Can I download full Twitch streams or VODs?",
        "This page is for clips. Long past broadcasts are not supported on the website.",
      ],
      [
        "What quality are Twitch clips?",
        "Usually 720p or 1080p, depending on the stream. Flexdow never upscales.",
      ],
      [
        "Do I need a Twitch account?",
        "No. Public clips download without signing in.",
      ],
      [
        "Can I use clips in my own videos?",
        "Use your own clips, or clips the streamer has allowed you to use.",
      ],
    ],
  },
  "streamable-downloader": {
    platform: "streamable",
    name: "Streamable",
    seoTitle: "Streamable Downloader – Save Videos as MP4",
    description:
      "Free Streamable downloader. Paste a public Streamable link and save the video as an MP4 with sound in its original quality. No login needed.",
    keywords: [
      "streamable downloader",
      "streamable video downloader",
      "download streamable video",
      "streamable to mp4",
    ],
    kicker: "Streamable downloader",
    title: "Download Streamable videos.",
    accent: "MP4, with sound.",
    lead: "Paste a public Streamable link. Flexdow saves the video in the quality it was uploaded in.",
    web: true,
    steps: [
      [
        "Copy the Streamable link",
        "Copy the address of the video, for example streamable.com/abc12.",
      ],
      [
        "Paste it above",
        "Paste the link into the box at the top of this page.",
      ],
      [
        "Download as MP4",
        "Pick the quality and press Download to save an MP4 with sound.",
      ],
    ],
    faq: [
      [
        "Why did a Streamable link stop working?",
        "Streamable deletes some videos after a while. If the page no longer plays the video, there is nothing left to download.",
      ],
      [
        "What quality are Streamable videos?",
        "Often 720p. Flexdow lists exactly what the upload has.",
      ],
      [
        "Do I need an account?",
        "No. Public Streamable links download without signing in.",
      ],
      [
        "Does it keep the sound?",
        "Yes. The downloaded MP4 includes the audio track.",
      ],
    ],
  },
  "youtube-video-downloader": {
    platform: "youtube",
    name: "YouTube",
    seoTitle: "YouTube Video Downloader – Free, Up to 4K and 8K",
    description:
      "Free YouTube video downloader for videos you own or may save. Get the real quality up to 4K or 8K with the free Flexdow command on your own computer.",
    keywords: [
      "youtube video downloader",
      "youtube downloader",
      "download youtube video",
      "youtube 4k downloader",
      "youtube video downloader free",
    ],
    kicker: "YouTube video downloader",
    title: "Download YouTube videos.",
    accent: "Up to 4K and 8K.",
    lead: "YouTube blocks downloads from cloud servers, so Flexdow gives you a free one-line command that downloads on your own computer, in the real quality up to 8K.",
    web: false,
    steps: [
      [
        "Paste the YouTube link above",
        "Flexdow checks the link and builds a ready-to-run command for it.",
      ],
      [
        "Run the command on your computer",
        "Copy the command into PowerShell (Windows) or Terminal (Mac, Linux). It uses the free Flexdow tool and needs Node.js.",
      ],
      [
        "Pick a quality",
        "Choose any quality the video really has, from 720p to 4K or 8K. The file is saved straight to your computer.",
      ],
    ],
    faq: [
      [
        "Why doesn't YouTube download directly on the website?",
        "YouTube refuses requests from data-centre servers. Running the free command on your own computer uses your own connection, which works.",
      ],
      [
        "Can I download YouTube videos in 4K?",
        "Yes, when the video was uploaded in 4K. The command lists only the qualities that really exist and never upscales.",
      ],
      [
        "How do I download my own YouTube uploads?",
        "YouTube Studio lets you download videos you uploaded. Flexdow's command also works for them.",
      ],
      [
        "Is it legal to download YouTube videos?",
        "YouTube's terms limit downloading. Only save your own videos or ones you have permission to keep.",
      ],
    ],
  },
};
