with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# =========================================================
# 1. Replace nav_logo-lucien (full logo, not scrolled)
# =========================================================
old_nav_lucien = (
    '<span\n'
    '                      class="nav_logo-lucien"\n'
    '                      style="\n'
    '                        font-family: var(--font-family--headings);\n'
    '                        font-weight: 800;\n'
    '                        font-size: 1.5rem;\n'
    '                        letter-spacing: 0.1rem;\n'
    '                        color: white;\n'
    '                        display: inline-flex;\n'
    '                        align-items: center;\n'
    '                        gap: 0.25rem;\n'
    '                      "\n'
    '                      >NETWORQ\n'
    '                      <span style="color: var(--base--bright-blue)"\n'
    '                        >GLOBAL</span\n'
    '                      ></span\n'
    '                    >'
)

new_nav_lucien = (
    '<span class="nav_logo-lucien">\n'
    '                      <img\n'
    '                        src="/brand/logo-inverted.svg"\n'
    '                        alt="Networq Global"\n'
    '                        style="height: 2rem; width: auto; display: block"\n'
    '                        loading="eager"\n'
    '                      />\n'
    '                    </span>'
)

if old_nav_lucien in content:
    content = content.replace(old_nav_lucien, new_nav_lucien)
    print('OK: nav_logo-lucien replaced')
else:
    # Try with \r\n
    old_nav_lucien_rn = old_nav_lucien.replace('\n', '\r\n')
    if old_nav_lucien_rn in content:
        content = content.replace(old_nav_lucien_rn, new_nav_lucien)
        print('OK: nav_logo-lucien replaced (CRLF)')
    else:
        print('FAIL: nav_logo-lucien not found - showing context:')
        idx = content.find('nav_logo-lucien')
        if idx >= 0:
            print(repr(content[idx:idx+600]))

# =========================================================
# 2. Replace nav_logo-len (icon, scrolled state)
# =========================================================
old_nav_len = (
    '<span\n'
    '                      class="nav_logo-len"\n'
    '                      style="\n'
    '                        font-family: var(--font-family--headings);\n'
    '                        font-weight: 800;\n'
    '                        font-size: 1.5rem;\n'
    '                        letter-spacing: 0.1rem;\n'
    '                        color: var(--base--bright-blue);\n'
    '                        display: inline-flex;\n'
    '                        align-items: center;\n'
    '                      "\n'
    '                      >NQ</span\n'
    '                    >'
)

new_nav_len = (
    '<span class="nav_logo-len">\n'
    '                      <img\n'
    '                        src="/brand/icon-inverted.svg"\n'
    '                        alt="Networq Global"\n'
    '                        style="height: 2rem; width: auto; display: block"\n'
    '                        loading="eager"\n'
    '                      />\n'
    '                    </span>'
)

if old_nav_len in content:
    content = content.replace(old_nav_len, new_nav_len)
    print('OK: nav_logo-len replaced')
else:
    old_nav_len_rn = old_nav_len.replace('\n', '\r\n')
    if old_nav_len_rn in content:
        content = content.replace(old_nav_len_rn, new_nav_len)
        print('OK: nav_logo-len replaced (CRLF)')
    else:
        print('FAIL: nav_logo-len not found')
        idx = content.find('nav_logo-len')
        if idx >= 0:
            print(repr(content[idx:idx+600]))

# =========================================================
# 3. Replace preloader logo (loading__logo)
# =========================================================
old_preloader = (
    '<div class="loading__logo">\n'
    '              <span\n'
    '                style="\n'
    '                  font-family: var(--font-family--headings);\n'
    '                  font-weight: 800;\n'
    '                  font-size: 2.5rem;\n'
    '                  letter-spacing: 0.15rem;\n'
    '                  color: white;\n'
    '                  display: inline-flex;\n'
    '                  align-items: center;\n'
    '                  gap: 0.4rem;\n'
    '                "\n'
    '                >NETWORQ\n'
    '                <span style="color: var(--base--bright-blue)"\n'
    '                  >GLOBAL</span\n'
    '                ></span\n'
    '              >\n'
    '            </div>'
)

new_preloader = (
    '<div class="loading__logo">\n'
    '              <img\n'
    '                src="/brand/logo-inverted.svg"\n'
    '                alt="Networq Global"\n'
    '                style="height: 3.5rem; width: auto; display: block"\n'
    '                loading="eager"\n'
    '              />\n'
    '            </div>'
)

if old_preloader in content:
    content = content.replace(old_preloader, new_preloader)
    print('OK: preloader logo replaced')
else:
    old_preloader_rn = old_preloader.replace('\n', '\r\n')
    if old_preloader_rn in content:
        content = content.replace(old_preloader_rn, new_preloader)
        print('OK: preloader logo replaced (CRLF)')
    else:
        print('FAIL: preloader not found - showing context:')
        idx = content.find('loading__logo')
        if idx >= 0:
            print(repr(content[idx:idx+800]))

# =========================================================
# 4. Replace footer brand logo
# =========================================================
old_footer_brand = (
    '<span\n'
    '                  style="\n'
    '                    font-family: var(--font-family--headings);\n'
    '                    font-weight: 800;\n'
    '                    font-size: clamp(3rem, 8vw, 7rem);\n'
    '                    letter-spacing: 0.2rem;\n'
    '                    color: white;\n'
    '                    display: inline-flex;\n'
    '                    align-items: center;\n'
    '                    gap: 1rem;\n'
    '                    line-height: 1;\n'
    '                  "\n'
    '                  >NETWORQ\n'
    '                  <span style="color: var(--base--bright-blue)"\n'
    '                    >GLOBAL</span\n'
    '                  ></span\n'
    '                >'
)

new_footer_brand = (
    '<img\n'
    '                  src="/brand/logo-inverted.svg"\n'
    '                  alt="Networq Global"\n'
    '                  style="max-height: clamp(3rem, 8vw, 6rem); width: auto; display: block; margin: 0 auto"\n'
    '                  loading="lazy"\n'
    '                />'
)

if old_footer_brand in content:
    content = content.replace(old_footer_brand, new_footer_brand)
    print('OK: footer brand replaced')
else:
    old_footer_brand_rn = old_footer_brand.replace('\n', '\r\n')
    if old_footer_brand_rn in content:
        content = content.replace(old_footer_brand_rn, new_footer_brand)
        print('OK: footer brand replaced (CRLF)')
    else:
        print('FAIL: footer brand not found - showing context:')
        idx = content.find('footer_brand')
        if idx >= 0:
            print(repr(content[idx:idx+800]))

# =========================================================
# 5. Add favicon link pointing to brand icon
# =========================================================
old_favicon = (
    '<link\n'
    '      href="https://cdn.prod.website-files.com/691c6d87f7c7155147d1252b/691c6df1526214de23162914_favicon.png"\n'
    '      rel="shortcut icon"\n'
    '      type="image/x-icon"\n'
    '    />'
)
new_favicon = (
    '<link\n'
    '      href="/brand/icon-inverted.svg"\n'
    '      rel="shortcut icon"\n'
    '      type="image/svg+xml"\n'
    '    />'
)

if old_favicon in content:
    content = content.replace(old_favicon, new_favicon)
    print('OK: favicon replaced')
else:
    old_favicon_rn = old_favicon.replace('\n', '\r\n')
    if old_favicon_rn in content:
        content = content.replace(old_favicon_rn, new_favicon)
        print('OK: favicon replaced (CRLF)')
    else:
        print('WARN: favicon not replaced (already updated or not found)')

# Also update apple-touch-icon
old_apple = (
    '<link\n'
    '      href="https://cdn.prod.website-files.com/691c6d87f7c7155147d1252b/691c6df58adafdba7ce53db9_webclip.png"\n'
    '      rel="apple-touch-icon"\n'
    '    />'
)
new_apple = (
    '<link\n'
    '      href="/brand/icon-colour.svg"\n'
    '      rel="apple-touch-icon"\n'
    '    />'
)

if old_apple in content:
    content = content.replace(old_apple, new_apple)
    print('OK: apple-touch-icon replaced')
else:
    old_apple_rn = old_apple.replace('\n', '\r\n')
    if old_apple_rn in content:
        content = content.replace(old_apple_rn, new_apple)
        print('OK: apple-touch-icon replaced (CRLF)')
    else:
        print('WARN: apple-touch-icon not replaced')

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print('\nDone! index.html saved.')
