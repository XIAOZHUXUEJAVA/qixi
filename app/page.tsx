import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import PoetryCard from "@/components/PoetryCard";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import StoryCard from "@/components/StoryCard";
import Timeline from "@/components/Timeline";
import TraditionCard from "@/components/TraditionCard";
import WishGenerator from "@/components/WishGenerator";

export default function Home() {
  return (
    <main>
      <HeroSection />

      <section id="origin" className="section-space paper-noise">
        <div className="section-shell">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
            <SectionTitle index="壹" subtitle="溯源" title="仰观星河，俯察人间" />
            <Reveal delay={.15}><p className="max-w-2xl text-base leading-[2.2] text-ink/60 lg:ml-auto">七夕的故事，最早写在星空里。古人仰望牵牛、织女二星，以天象寄托对时序、农耕与情感的理解。历经两千余年，它从星宿崇拜走入民间生活，也从女子乞巧的节日，生长为中国人关于相守与长情的浪漫想象。</p></Reveal>
          </div>
          <Timeline />
        </div>
      </section>

      <section id="story" className="section-space bg-night text-paper paper-noise">
        <div className="section-shell">
          <SectionTitle index="贰" subtitle="传说" title="一年一度鹊桥会" />
          <Reveal className="mt-10 max-w-2xl text-paper/55"><p>银河迢迢，七夕一会。让古老传说如画卷般，在月色中徐徐展开。</p></Reveal>
          <div className="mt-16 space-y-7 lg:mt-24">
            <StoryCard scene="meeting" number="一" title="天河相遇" subtitle="星河有信 · 初见倾心" text="织女是天帝之孙，日夜织造云锦。牛郎独居人间，以耕牛为伴。两个世界，在命运的微光中悄然靠近。" quote="迢迢牵牛星，皎皎河汉女。" />
            <StoryCard scene="earth" number="二" title="织女下凡" subtitle="清泉照影 · 结发人间" text="织女来到人间，与勤恳善良的牛郎相识相爱。他们男耕女织，儿女绕膝，在寻常烟火里寻得最珍贵的圆满。" quote="愿得一心人，白头不相离。" />
            <StoryCard scene="separation" number="三" title="银河阻隔" subtitle="银簪划落 · 天地相隔" text="天规不容仙凡相恋。王母以银簪划出滔滔天河，从此一水盈盈，咫尺却如天涯。思念，成为横贯星河的微光。" quote="盈盈一水间，脉脉不得语。" />
            <StoryCard scene="reunion" number="四" title="鹊桥相会" subtitle="万鹊衔枝 · 七夕相逢" text="真情感动喜鹊，每到七月初七，万千喜鹊飞临天河，以羽翼搭桥，让相爱之人得以一年一度相见。" quote="金风玉露一相逢，便胜却人间无数。" />
          </div>
        </div>
      </section>

      <section id="poetry" className="section-space relative overflow-hidden paper-noise">
        <span className="pointer-events-none absolute right-[-2%] top-10 select-none text-[16rem] text-dai/[.025] sm:text-[24rem]">诗</span>
        <div className="section-shell relative">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-end">
            <SectionTitle index="叁" subtitle="诗章" title="中国人的长情，写在诗里" />
            <Reveal><p className="max-w-xl text-base leading-[2.1] text-ink/55 lg:ml-auto">一纸诗笺，收住千年前的月光。点击展开笺注，读懂诗句背后的相思与旷达。</p></Reveal>
          </div>
          <div className="mt-16 grid items-start gap-7 lg:mt-24 lg:grid-cols-2">
            <PoetryCard dynasty="宋" author="秦观" title="鹊桥仙·纤云弄巧" lines={["纤云弄巧，飞星传恨，", "银汉迢迢暗度。", "两情若是久长时，", "又岂在朝朝暮暮。"]} background="此词借牛郎织女悲欢离合的神话，歌颂真挚、纯洁、坚贞的爱情，写出了超越朝夕相守的情感境界。" analysis="结句将聚少离多的遗憾化为对长久精神相守的笃定，使七夕不再只是离愁，更成为中国爱情观中“情长胜于形守”的经典表达。" />
            <PoetryCard dynasty="唐" author="杜牧" title="秋夕" lines={["银烛秋光冷画屏，", "轻罗小扇扑流萤。", "天阶夜色凉如水，", "卧看牵牛织女星。"]} background="诗人以宫中女子秋夜独坐为画面，银烛、画屏、流萤与星河共同构成清冷幽静的七夕夜。" analysis="“凉如水”既写夜色，也写心境。结尾凝望牵牛织女星，将难言的孤独与对相逢的期许，轻轻托付给遥远天河。" />
          </div>
        </div>
      </section>

      <section id="traditions" className="section-space bg-[#e9e1d3] paper-noise">
        <div className="section-shell">
          <div className="grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
            <div className="lg:sticky lg:top-20 lg:self-start"><SectionTitle index="肆" subtitle="风物" title="月下人间，巧意万千" /><Reveal className="mt-9 max-w-md text-sm leading-[2.1] text-ink/55"><p>七夕不止关乎爱情。它也承载着古代女性对智慧、技艺与美好生活的向往。</p></Reveal></div>
            <div>
              <TraditionCard index="01" title="乞巧" subtitle="向星而祈 · 心灵手巧" text="女子在庭院设香案、陈瓜果，遥拜织女，祈愿获得智慧与精巧技艺，也寄托对美好人生的愿望。" symbol="star" />
              <TraditionCard index="02" title="穿针乞巧" subtitle="月下引线 · 七孔相连" text="七夕月色下，以五彩丝线穿七孔针。穿得快而准者被视为“得巧”，是古代女子展示手艺的雅致游戏。" symbol="needle" />
              <TraditionCard index="03" title="赏星拜月" subtitle="仰望天河 · 观星识时" text="牵牛、织女隔河相望。古人在观星中认识时序，也把关于相逢、愿望和命运的想象投向夜空。" symbol="moon" />
              <TraditionCard index="04" title="巧果" subtitle="以食寄意 · 七夕时味" text="以面粉、糖蜜制成花鸟纹样的酥脆点心，形巧意美。家人围坐分食，让节日落进温暖的人间烟火。" symbol="fruit" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-space overflow-hidden paper-noise">
        <div className="section-shell">
          <Reveal className="text-center"><p className="eyebrow">伍 · 长情</p><p className="mx-auto mt-16 whitespace-nowrap text-[clamp(1.3rem,5.5vw,5.2rem)] leading-[1.55] tracking-[.06em] text-dai sm:tracking-[.12em]">“执子之手，<span className="text-cinnabar">与子偕老</span>。”</p><div className="mx-auto mt-12 h-20 w-px bg-gradient-to-b from-cinnabar/60 to-transparent" /><p className="mx-auto mt-10 max-w-2xl text-base leading-[2.2] text-ink/55">中国人的爱情，不只在惊鸿一瞥，更在四季三餐；不只在山盟海誓，更在漫长岁月里的彼此照亮。</p></Reveal>
          <div className="mt-24 grid gap-px bg-dai/10 sm:grid-cols-3">
            {[ ["相知", "懂得，是比心动更深的浪漫"], ["相守", "把寻常日子过成细水长流"], ["相望", "纵隔山海，仍有明月寄相思"] ].map(([title, text], i) => <Reveal key={title} delay={i * .1} className="bg-paper px-7 py-12 text-center sm:py-16"><span className="text-xs text-cinnabar">0{i + 1}</span><h3 className="mt-6 text-3xl tracking-[.2em] text-dai">{title}</h3><p className="mt-5 text-sm text-ink/50">{text}</p></Reveal>)}
          </div>
        </div>
      </section>

      <section id="wish" className="section-space bg-night text-paper paper-noise">
        <div className="section-shell">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end"><SectionTitle index="陆" subtitle="寄愿" title="裁一页星光，写给所念之人" /><Reveal><p className="max-w-xl text-paper/50 lg:ml-auto">让古老祝愿有一种新的抵达方式。写下一句话，生成一纸属于你的七夕信笺。</p></Reveal></div>
          <WishGenerator />
        </div>
      </section>

      <Footer />
    </main>
  );
}
