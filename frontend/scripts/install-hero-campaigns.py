"""Install the two responsive campaign headers without replacing existing CSS."""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
BEGIN = "/* BEGIN MEL HERO CAMPAIGN */"
END = "/* END MEL HERO CAMPAIGN */"

PROJECTS = """
@media screen {
  .orange-page .orange-hero {
    background: #f4ce94 url('../assets/projects/campaign-art-nouveau.webp') right center / cover no-repeat;
    color: #6b2c17;
    border-bottom: 4px solid #8c461e;
  }
  .orange-page .orange-hero::before { display: none; }
  .orange-page .orange-hero-inner {
    max-width: 1920px;
    min-height: clamp(400px, 33.333vw, 720px);
    grid-template-columns: minmax(0, 54fr) minmax(0, 46fr);
    gap: 0;
    padding: clamp(43px, 5vw, 92px) clamp(40px, 5.5vw, 112px);
  }
  .orange-page .orange-hero-copy { max-width: 710px; }
  .orange-page .orange-eyebrow {
    color: #6d371d;
    font: 700 12px/1.5 Arial, sans-serif;
    letter-spacing: .21em;
    margin-bottom: clamp(14px, 1.5vw, 26px);
  }
  .orange-page .orange-hero h1 {
    font: 700 clamp(40px, 4.9vw, 88px)/1.03 "Goudy Old Style", "Palatino Linotype", "Book Antiqua", Georgia, serif;
    letter-spacing: -.045em;
    text-shadow: none;
    color: #782610;
  }
  .orange-page .orange-hero h1 em { color: #a04a19; font-style: italic; }
  .orange-page .orange-tagline {
    font: italic 700 clamp(17px, 1.55vw, 23px)/1.4 "Palatino Linotype", Georgia, serif;
    color: #6b2c17;
    margin: 20px 0 23px;
  }
  .orange-page .orange-hero-action {
    background: #7f3015; color: #fff0d4;
    border: 1px solid #e7af6c; border-radius: 22px 3px 22px 3px;
    padding: 11px 22px;
    box-shadow: inset 0 0 0 2px #7f3015, inset 0 0 0 3px #d49a59;
  }
  .orange-page .orange-hero-action:hover { background: #9a411a; transform: none; }
  /* The bottle is part of the new artwork, not a second floating image. */
  .orange-page .orange-product { min-height: 0; }
  .orange-page .orange-product > * { display: none; }
}
@media screen and (max-width: 1100px) {
  .orange-page .orange-hero { background: #f4d29a; }
  .orange-page .orange-hero-inner {
    display: grid; grid-template-columns: minmax(0, 1fr); padding: 0;
    min-height: 0; gap: 0;
  }
  .orange-page .orange-hero-copy {
    max-width: 740px; width: calc(100% - 32px);
    margin: 16px auto 0; padding: clamp(20px, 5vw, 45px) 16px 23px;
    border: 1px solid #a8602d; border-bottom: 0; text-align: center;
  }
  .orange-page .orange-hero h1 { font-size: clamp(36px, 6.4vw, 70px); }
  .orange-page .orange-product {
    display: block; min-height: clamp(255px, 74vw, 475px);
    background: #f4ce94 url('../assets/projects/campaign-art-nouveau.webp') right center / auto 100% no-repeat;
    border-top: 1px solid #a8602d;
  }
}
"""

RESUME = """
@media screen {
  .cv-page .cv-hero {
    background: #06291f url('../assets/resume/campaign-art-deco.webp') right center / cover no-repeat;
    border-bottom: 4px solid #bf9751;
    color: #f6e6ba;
  }
  .cv-page .cv-hero::before { display: none; }
  .cv-page .cv-hero-inner {
    max-width: 1920px;
    min-height: clamp(470px, 33.333vw, 720px);
    grid-template-columns: minmax(0, 57fr) minmax(0, 43fr);
    gap: 0;
    padding: clamp(40px, 4.5vw, 85px) clamp(40px, 5.5vw, 112px);
  }
  .cv-page .cv-hero-copy { max-width: 760px; }
  .cv-page .cv-eyebrow {
    color: #e6c884; font-weight: 700; letter-spacing: .22em;
    margin-bottom: clamp(16px, 1.5vw, 25px);
  }
  .cv-page .cv-hero h1 {
    font: 400 clamp(36px, 4.1vw, 78px)/1.06 "Century Gothic", "Trebuchet MS", Arial, sans-serif;
    text-transform: uppercase;
    letter-spacing: .015em;
    color: #f9e7b7;
    text-shadow: none;
  }
  .cv-page .cv-hero h1 em {
    font-style: normal; font-weight: inherit; color: #e8c774;
  }
  .cv-page .cv-hero-role {
    padding-top: 14px; border-top: 1px solid #c09a53;
    margin: 19px 0 20px; max-width: 530px;
    color: #f6e9ce;
    font-size: clamp(14px, 1.15vw, 18px);
  }
  .cv-page .cv-hero .cv-dispenser {
    max-width: 435px; border: 1px solid #d8b76f; border-radius: 2px;
    background: linear-gradient(112deg,#765026,#f5dc97 25%,#bd9652 48%,#f5dfa3 72%,#8f6635);
    box-shadow: 0 5px 0 #041b16, 0 10px 22px #021a14b0;
  }
  .cv-page .cv-hero .cv-dispenser-top,
  .cv-page .cv-hero .cv-dispenser-bottom { border-radius: 0; background: #0a2e24; }
  .cv-page .cv-hero .cv-dispenser-face { background: #10382b; }
  .cv-page .cv-hero .cv-dispense-button {
    border-radius: 1px; background: linear-gradient(#f9e5ad,#d3a75b);
    color: #112d23; border-color: #ffedc1; box-shadow: 0 3px #806031;
  }
  .cv-page .cv-hero .cv-dispense-button:hover:not(:disabled) { background: #fff0c7; }
  .cv-page .cv-product { min-height: 0; max-height: none; }
  .cv-page .cv-product > * { display: none; }
}
@media screen and (max-width: 1100px) {
  .cv-page .cv-hero { background: #06291f; }
  .cv-page .cv-hero-inner {
    display: grid; grid-template-columns: minmax(0, 1fr);
    padding: 0; min-height: 0; gap: 0;
  }
  .cv-page .cv-hero-copy {
    max-width: 740px; width: calc(100% - 32px);
    margin: 16px auto 0; padding: clamp(20px, 5vw, 40px) 14px 21px;
    border: 1px solid #a98449; border-bottom: 0; text-align: center;
  }
  .cv-page .cv-hero h1 { font-size: clamp(29px, 5.65vw, 64px); }
  .cv-page .cv-hero-role { margin: 19px auto 20px; }
  .cv-page .cv-hero .cv-dispenser { margin-inline: auto; text-align: left; }
  .cv-page .cv-product {
    display: block; min-height: clamp(260px, 74vw, 475px); max-height: none;
    background: #06291f url('../assets/resume/campaign-art-deco.webp') right center / auto 100% no-repeat;
    border-top: 1px solid #a98449;
  }
}
@media screen and (max-width: 380px) {
  .cv-page .cv-hero-copy { width: calc(100% - 24px); padding-inline: 8px; }
  .cv-page .cv-hero h1 { font-size: clamp(25px, 7vw, 28px); }
}
"""

def install():
    changes = []
    for css_name, asset, selector, block in [
        ('Projects.css', 'projects/campaign-art-nouveau.webp', '.orange-hero-inner', PROJECTS),
        ('Resume.css', 'resume/campaign-art-deco.webp', '.cv-hero-inner', RESUME),
    ]:
        css = ROOT / 'src' / 'styles' / css_name
        image = ROOT / 'src' / 'assets' / asset
        if not css.is_file() or not image.is_file():
            raise SystemExit(f'Cannot find {css} or {image}. Extract the ZIP into the frontend directory first.')
        original = css.read_text(encoding='utf-8-sig')
        if selector not in original:
            raise SystemExit(f'{css_name} does not appear to contain the expected hero. No CSS changed.')
        if original.count(BEGIN) != original.count(END) or original.count(BEGIN) > 1:
            raise SystemExit(f'Invalid existing campaign markers in {css_name}. No CSS changed.')
        # Replace only our own previously installed block. All other CSS is preserved.
        cleaned = re.sub(re.escape(BEGIN) + r'.*?' + re.escape(END), '', original, flags=re.S).rstrip()
        result = cleaned + '\n\n' + BEGIN + '\n' + block.strip() + '\n' + END + '\n'
        changes.append((css, result))
    for css, result in changes:
        css.write_text(result, encoding='utf-8')
        print(f'Updated {css.relative_to(ROOT)}')
    print('Art Nouveau and Art Deco headers installed.')

if __name__ == '__main__':
    install()
