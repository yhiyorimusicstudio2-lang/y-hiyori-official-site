export type Language = "ja" | "ko" | "en";

type Fact = { k: string; v: string };

type TranslationSchema = {
  nav: {
    profile: string;
    sound: string;
    discography: string;
    contact: string;
    backHome: string;
  };
  hero: {
    eyebrow: string;
    profileText: string;
    subtitle: string;
    worksCta: string;
    contactCta: string;
    scroll: string;
    kana: string;
  };
  marquee: string[];
  about: {
    label: string;
    title: string;
    body: string;
    facts: Fact[];
  };
  sound: {
    label: string;
    title: string;
    caption: string;
  };
  discography: {
    label: string;
    title: string;
  };
  contactSection: {
    label: string;
    title: string;
    text: string;
    button: string;
  };
  contactPage: {
    eyebrow: string;
    title: string;
    description: string;
    typeLabel: string;
    typePlaceholder: string;
    typeIndividual: string;
    typeCompany: string;
    name: string;
    companyName: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
    phoneOptional: string;
    nextToConfirm: string;
    backToEdit: string;
    finalSubmit: string;
    sending: string;
    success: string;
    error: string;
    configError: string;
    confirmTitle: string;
    confirmDescription: string;
    fieldRequired: string;
    placeholderSubjectIndividual: string;
    placeholderSubjectCompany: string;
    placeholderMessageIndividual: string;
    placeholderMessageCompany: string;
  };
  validation: {
    selectInquiryType: string;
    requiredName: string;
    requiredCompanyName: string;
    requiredEmail: string;
    invalidEmail: string;
    requiredSubject: string;
    requiredMessage: string;
  };
  modal: {
    listen: string;
    detail: string;
    close: string;
  };
  release: {
    eyebrow: string;
    listen: string;
    releaseDate: string;
    trackList: string;
    credits: string;
    shortsLabel: string;
    shortsTitle: string;
    artistProfile: string;
    artistPage: string;
    share: string;
    copyLink: string;
    copied: string;
  };
  footer: {
    rights: string;
    tagline: string;
  };
};

// 日本語の \u200b は「ここで改行してよい」目印（画面には表示されない）
export const translations: Record<Language, TranslationSchema> = {
  ja: {
    nav: {
      profile: "プロフィール",
      sound: "サウンド",
      discography: "参加作品",
      contact: "お問い合わせ",
      backHome: "トップへ戻る",
    },
    hero: {
      eyebrow: "Composer / Track Maker / Producer",
      profileText:
        "現在{age}歳で\u200bK-popアーティストに\u200b楽曲提供を\u200b目標に\u200b活動しています。",
      subtitle:
        "韓国で\u200bFull8loom gloryface\u200b作曲家と\u200b楽曲制作。\u200b821sound見学を\u200b経験。",
      worksCta: "作品を見る",
      contactCta: "お問い合わせ",
      scroll: "Scroll",
      kana: "山口 陽縁",
    },
    marquee: [
      "作曲",
      "Composer",
      "編曲",
      "Track Maker",
      "作詞",
      "Producer",
      "K-Pop",
      "Songwriting",
    ],
    about: {
      label: "Profile",
      title: "音で、物語を描く。",
      body:
        "作詞・作曲・編曲までを一貫して手がける、{age}歳の作曲家。韓国ではFull8loomのgloryface作曲家との楽曲制作を経験し、821soundのスタジオを見学。ジャンルや国境を越えて、聴く人の記憶に残るサウンドを追求しています。",
      facts: [
        { k: "Age", v: "{age}" },
        { k: "Based in", v: "Japan" },
        { k: "Field", v: "K-Pop / Pop" },
        { k: "Role", v: "Composer · Producer" },
      ],
    },
    sound: {
      label: "Latest",
      title: "サウンドを聴く",
      caption: "Released Works",
    },
    discography: {
      label: "Discography",
      title: "参加作品",
    },
    contactSection: {
      label: "Contact",
      title: "お問い合わせ",
      text:
        "制作依頼、共同制作、楽曲提供のご相談などは、専用フォームからご連絡ください。",
      button: "お問い合わせへ進む",
    },
    contactPage: {
      eyebrow: "Contact",
      title: "お問い合わせ入力",
      description:
        "お問い合わせ区分を選択したうえで、必要事項をご入力ください。",
      typeLabel: "お問い合わせ区分",
      typePlaceholder: "区分を選択してください",
      typeIndividual: "個人",
      typeCompany: "法人",
      name: "お名前",
      companyName: "法人名",
      email: "返信用メールアドレス",
      phone: "電話番号",
      subject: "要件",
      message: "内容",
      phoneOptional: "電話番号（任意）",
      nextToConfirm: "確認画面へ進む",
      backToEdit: "入力に戻る",
      finalSubmit: "送信完了",
      sending: "送信中...",
      success: "送信が完了しました。",
      error: "送信に失敗しました。時間をおいて再度お試しください。",
      configError: "EmailJSの設定が未完了です。",
      confirmTitle: "入力内容の確認",
      confirmDescription: "以下の内容で送信してよろしいですか？",
      fieldRequired: "必須",
      placeholderSubjectIndividual: "",
      placeholderSubjectCompany: "",
      placeholderMessageIndividual: "",
      placeholderMessageCompany: "",
    },
    validation: {
      selectInquiryType: "お問い合わせ区分を選択してください。",
      requiredName: "お名前を入力してください。",
      requiredCompanyName: "法人名を入力してください。",
      requiredEmail: "メールアドレスを入力してください。",
      invalidEmail: "正しいメールアドレスを入力してください。",
      requiredSubject: "要件を入力してください。",
      requiredMessage: "内容を入力してください。",
    },
    modal: {
      listen: "配信ページを見る",
      detail: "作品詳細",
      close: "閉じる",
    },
    release: {
      eyebrow: "Release",
      listen: "Listen",
      releaseDate: "配信日",
      trackList: "収録曲",
      credits: "クレジット",
      shortsLabel: "YouTube Shorts",
      shortsTitle: "YouTube Shortsで利用できます",
      artistProfile: "アーティストプロフィール",
      artistPage: "アーティストページ",
      share: "このページをシェア",
      copyLink: "URLをコピー",
      copied: "コピーしました",
    },
    footer: {
      rights: "All Rights Reserved.",
      tagline: "Composer / Track Maker / Producer",
    },
  },

  ko: {
    nav: {
      profile: "프로필",
      sound: "사운드",
      discography: "디스코그래피",
      contact: "문의하기",
      backHome: "홈으로 돌아가기",
    },
    hero: {
      eyebrow: "Composer / Track Maker / Producer",
      profileText:
        "저는 2008년생으로, K-pop 아티스트와의 작업을 목표로 활동하고 있는 트랙메이커입니다.",
      subtitle:
        "한국에서 Full8loom gloryface 작곡가와 곡을 제작. 821sound 견학 경험.",
      worksCta: "작품 보기",
      contactCta: "문의하기",
      scroll: "Scroll",
      kana: "야마구치 히요리",
    },
    marquee: [
      "작곡",
      "Composer",
      "편곡",
      "Track Maker",
      "작사",
      "Producer",
      "K-Pop",
      "Songwriting",
    ],
    about: {
      label: "Profile",
      title: "음악으로 이야기를 그리다.",
      body:
        "작사·작곡·편곡까지 직접 작업하는 2008년생 작곡가. 한국에서는 Full8loom의 gloryface 작곡가와 곡을 제작했고, 821sound 스튜디오를 견학했습니다. 장르와 국경을 넘어, 듣는 이의 기억에 남는 사운드를 추구합니다.",
      facts: [
        { k: "Age", v: "{age}" },
        { k: "Based in", v: "Japan" },
        { k: "Field", v: "K-Pop / Pop" },
        { k: "Role", v: "Composer · Producer" },
      ],
    },
    sound: {
      label: "Latest",
      title: "사운드 듣기",
      caption: "Released Works",
    },
    discography: {
      label: "Discography",
      title: "참여 작품",
    },
    contactSection: {
      label: "Contact",
      title: "문의하기",
      text:
        "작업 의뢰, 공동 제작, 곡 제공 관련 문의는 전용 양식을 통해 연락 부탁드립니다.",
      button: "문의 페이지로 이동",
    },
    contactPage: {
      eyebrow: "Contact",
      title: "문의 입력",
      description: "문의 구분을 선택한 뒤 필요한 내용을 입력해 주세요.",
      typeLabel: "문의 구분",
      typePlaceholder: "구분을 선택해 주세요",
      typeIndividual: "개인",
      typeCompany: "법인",
      name: "이름",
      companyName: "법인명",
      email: "회신용 이메일",
      phone: "전화번호",
      subject: "용건",
      message: "내용",
      phoneOptional: "전화번호 (선택)",
      nextToConfirm: "확인 화면으로",
      backToEdit: "수정하기",
      finalSubmit: "전송 완료",
      sending: "전송 중...",
      success: "전송이 완료되었습니다.",
      error: "전송에 실패했습니다. 잠시 후 다시 시도해 주세요.",
      configError: "EmailJS 설정이 완료되지 않았습니다.",
      confirmTitle: "입력 내용 확인",
      confirmDescription: "아래 내용으로 전송하시겠습니까?",
      fieldRequired: "필수",
      placeholderSubjectIndividual: "",
      placeholderSubjectCompany: "",
      placeholderMessageIndividual: "",
      placeholderMessageCompany: "",
    },
    validation: {
      selectInquiryType: "문의 구분을 선택해 주세요.",
      requiredName: "이름을 입력해 주세요.",
      requiredCompanyName: "법인명을 입력해 주세요.",
      requiredEmail: "이메일을 입력해 주세요.",
      invalidEmail: "올바른 이메일 주소를 입력해 주세요.",
      requiredSubject: "용건을 입력해 주세요.",
      requiredMessage: "내용을 입력해 주세요.",
    },
    modal: {
      listen: "음원 듣기",
      detail: "작품 상세",
      close: "닫기",
    },
    release: {
      eyebrow: "Release",
      listen: "듣기",
      releaseDate: "발매일",
      trackList: "수록곡",
      credits: "크레딧",
      shortsLabel: "YouTube Shorts",
      shortsTitle: "YouTube Shorts에서 사용할 수 있습니다",
      artistProfile: "아티스트 프로필",
      artistPage: "아티스트 페이지",
      share: "이 페이지 공유",
      copyLink: "URL 복사",
      copied: "복사했습니다",
    },
    footer: {
      rights: "All Rights Reserved.",
      tagline: "Composer / Track Maker / Producer",
    },
  },

  en: {
    nav: {
      profile: "Profile",
      sound: "Sound",
      discography: "Discography",
      contact: "Contact",
      backHome: "Back to Home",
    },
    hero: {
      eyebrow: "Composer / Track Maker / Producer",
      profileText:
        "Currently {age} years old, working toward a career in songwriting and production for K-pop artists.",
      subtitle:
        "Composer Full8loom Gloryface and song production in Korea. Experience 821 sound tour.",
      worksCta: "View Works",
      contactCta: "Contact",
      scroll: "Scroll",
      kana: "Yamaguchi Hiyori",
    },
    marquee: [
      "Composing",
      "Composer",
      "Arrangement",
      "Track Maker",
      "Lyrics",
      "Producer",
      "K-Pop",
      "Songwriting",
    ],
    about: {
      label: "Profile",
      title: "Painting stories with sound.",
      body:
        "A {age}-year-old composer working across lyrics, composition, and arrangement. In Korea, produced music with composer Gloryface of Full8loom and toured the 821sound studio. Chasing sounds that stay with the listener — across genres and borders.",
      facts: [
        { k: "Age", v: "{age}" },
        { k: "Based in", v: "Japan" },
        { k: "Field", v: "K-Pop / Pop" },
        { k: "Role", v: "Composer · Producer" },
      ],
    },
    sound: {
      label: "Latest",
      title: "Listen to the sound",
      caption: "Released Works",
    },
    discography: {
      label: "Discography",
      title: "Selected Works",
    },
    contactSection: {
      label: "Contact",
      title: "Contact",
      text:
        "For commissions, collaborations, and music inquiries, please use the dedicated form.",
      button: "Contact",
    },
    contactPage: {
      eyebrow: "Contact",
      title: "Contact Form",
      description:
        "Please select the inquiry type and fill in the required information.",
      typeLabel: "Inquiry Type",
      typePlaceholder: "Please select a type",
      typeIndividual: "Individual",
      typeCompany: "Company",
      name: "Name",
      companyName: "Company Name",
      email: "Reply Email Address",
      phone: "Phone Number",
      subject: "Subject",
      message: "Message",
      phoneOptional: "Phone Number (Optional)",
      nextToConfirm: "Review Details",
      backToEdit: "Back to Edit",
      finalSubmit: "Send",
      sending: "Sending...",
      success: "Your message has been sent.",
      error: "Failed to send. Please try again later.",
      configError: "EmailJS is not configured yet.",
      confirmTitle: "Review Your Message",
      confirmDescription: "Please confirm the details below before sending.",
      fieldRequired: "Required",
      placeholderSubjectIndividual: "",
      placeholderSubjectCompany: "",
      placeholderMessageIndividual: "",
      placeholderMessageCompany: "",
    },
    validation: {
      selectInquiryType: "Please select an inquiry type.",
      requiredName: "Please enter your name.",
      requiredCompanyName: "Please enter your company name.",
      requiredEmail: "Please enter your email address.",
      invalidEmail: "Please enter a valid email address.",
      requiredSubject: "Please enter a subject.",
      requiredMessage: "Please enter your message.",
    },
    modal: {
      listen: "Listen Now",
      detail: "Work Detail",
      close: "Close",
    },
    release: {
      eyebrow: "Release",
      listen: "Listen",
      releaseDate: "Release Date",
      trackList: "Track List",
      credits: "Credits",
      shortsLabel: "YouTube Shorts",
      shortsTitle: "Music available for YouTube Shorts",
      artistProfile: "Artist Profile",
      artistPage: "Artist page",
      share: "Share this Page",
      copyLink: "Copy URL",
      copied: "Copied",
    },
    footer: {
      rights: "All Rights Reserved.",
      tagline: "Composer / Track Maker / Producer",
    },
  },
};
