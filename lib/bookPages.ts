export type BookPage = {
  id: string;
  image: string;
  alt: string;
  text: string;
  textTone?: "light" | "dark";
  textPlacement?: "right" | "bottom" | "left";
  final?: boolean;
};

export const cover = {
  image: "/book/story-01.jpg",
  alt: "花畑を飛ぶ小さなみつばち"
};

export const pages: BookPage[] = [
  {
    id: "flowers",
    image: "/book/story-01.jpg",
    alt: "赤、黄色、紫の花が咲く花畑を小さなみつばちが飛んでいる",
    text: "ある あつい なつのひ。\n\nみつばちは\nはなから はなへと\nとびまわっていました。"
  },
  {
    id: "work",
    image: "/book/story-02.jpg",
    alt: "黄色い花の上でみつばちが働いている",
    text: "はなから はなへ。\n\nいのちから いのちへ。\n\nそれが\nみつばちの しごとでした。"
  },
  {
    id: "hot",
    image: "/book/story-03.jpg",
    alt: "花や空の下で、みつばちが少し疲れたようにしている",
    text: "でも\n\nそのひは\nいつもより\nすこしだけ\nあつかったのです。"
  },
  {
    id: "puddle",
    image: "/book/story-04.jpg",
    alt: "石に囲まれた湖のように広いみずたまりを、みつばちが見つめている",
    text: "「ちょっとだけ\nやすもうかな」\n\nみつばちは\nみずたまりを\nみつけました。"
  },
  {
    id: "light",
    image: "/book/story-05.jpg",
    alt: "みずたまりの中央で光がゆらゆらと揺れている",
    text: "すると\n\nみずのなかに\nゆらゆらと\nゆれる ひかり。"
  },
  {
    id: "gazing",
    image: "/book/story-06.jpg",
    alt: "みつばちが大きな余白の中で水面の光を見つめている",
    text: "きれいだな。\n\nなんだか\nたのしそうだな。"
  },
  {
    id: "first-step",
    image: "/book/story-07.jpg",
    alt: "みつばちが足先だけを水面に近づけ、遠くの光を見ている",
    text: "「ぼくも\nあそこへ\nいってみたいな」"
  },
  {
    id: "drop",
    image: "/book/story-08.jpg",
    alt: "みつばちが水に落ち、小さなしぶきが上がった瞬間",
    text: "ぽとん。"
  },
  {
    id: "struggle",
    image: "/book/story-09.jpg",
    alt: "みつばちが水の中で光へ向かって必死にもがいている",
    text: "ばしゃっ。\n\nばしゃっ。\n\nばしゃっ。\n\nひかりは\nすぐそこなのに。"
  },
  {
    id: "rescue",
    image: "/book/story-10.jpg",
    alt: "大きなやさしい手がみつばちをすくいあげている",
    text: "そのときでした。\n\nおおきな てが\nみつばちを\nすくいあげました。"
  },
  {
    id: "stone",
    image: "/book/story-11.jpg",
    alt: "石の上で休むみつばちが、遠くのみずたまりの光を見ている",
    text: "たすかった。\n\nそう おもいました。\n\nでも――"
  },
  {
    id: "wind",
    image: "/book/story-12.jpg",
    alt: "みずたまりの水面に風が吹き、光が揺れている",
    text: "かぜが ふくと\n\nみずも\nひかりも\nゆれました。"
  },
  {
    id: "again",
    image: "/book/story-13.jpg",
    alt: "湖のようなみずたまりの光に、みつばちが引き寄せられている",
    text: "あの ひかり。\n\nどうしても\nきになりました。"
  },
  {
    id: "again-drop",
    image: "/book/story-14.jpg",
    alt: "みつばちがふたたび水に落ち、静かな絶望の中にいる",
    text: "ぽとん。\n\nまた\nみずのなか。"
  },
  {
    id: "ant",
    image: "/book/story-15.jpg",
    alt: "ちいさなありがおおきなみつばちを運んでいる",
    text: "ちいさな ありが\n\nみつばちを\nはこんでいました。"
  },
  {
    id: "sun",
    image: "/book/story-16.jpg",
    alt: "青空と正午の太陽、下に小さなみずたまりだけがある",
    text: "みずのなかで\nゆれていた ひかり。\n\nそのひかりは\nみずのなかには\nありませんでした。\n\nただ\nおひさまは\nあの日も\nいまも\nかわらず\nそこにあります。",
    final: true
  }
];
