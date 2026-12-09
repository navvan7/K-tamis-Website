# HANDOFF: K-tamis Dessert Studio

> HOW TO USE THIS FILE
> 1. Replace every [bracketed text] with your own answer.
> 2. Keep this file inside your project root folder (next to index.html).

---

## 1. Student Information

- **Name:** [Elefante, Van Erich M.]
- **Course & Section:** [IDA1, HUMCOM]
- **Root Folder Name:** [Activity 6, Elefante - Folder]
- **Date of Week 1 Check:** [Month Day, Year]
- **No-Switch Policy:** [x] I understand that my theme is LOCKED after the Week 1 check and I cannot change it later.

---

## 2. UX Project Proposal

### 2.1 User Problem
Many young cooks in the Philippines want to make Korean desserts like bingsu, hotteok, and dalgona. But most online recipes use hard-to-find or expensive ingredients and tools. My website teaches how to make six Korean treats using local ingredients, with short video guides and budget tips that don’t need special equipment.

### 2.2 Target Audience

- **Age range:** 15-35 years old
- **Who they are:** Students and young adults who bake at home and follow food videos
- **Devices they use:** Mostly smartphones, sometimes a shared laptop
- **Internet access:** Mobile data that can be slow, so videos load only when the user presses play
- **Accessibility needs:** Large readable text, strong color contrast, clear labels on every form field, and keyboard-friendly navigation
- **How this affects my design:** Big tap targets, a simple 6-link menu, one recipe per card, and light pages with no autoplay video

### 2.3 Chosen Aesthetic Theme

- **Theme name:** Cream Cafe (minimalist Korean cafe)
- **3 mood words:** calm, warm, airy
- **Why this theme fits my users:** Soft cream, sage, blush and butter colors feel like a quiet cafe and keep the focus on the food. Dark brown text on cream gives strong contrast for easy reading on a phone.

### 2.4 Interface Goals

1. Users can find any of the six recipes within 2 clicks from the home page.
2. Users can watch a tutorial video and open the full ingredients and method on the same recipe card.
3. Users can read all text comfortably on a phone without zooming or sideways scrolling.
4. Users can send a message using the contact form (Full Name, Email Address, Message).
5. Users can share a bake on the blog page and read the studio notes.

---

## 3. Design Tokens Summary
*Copied from the :root block in css/style.css.*

| Token Name         | Value                | Where I Use It                       |
| ------------------ | -------------------- | ------------------------------------ |
| --color-primary    | #94545c              | Buttons, links, active menu item     |
| --color-secondary  | #dde3d1              | Note cards (sage)                    |
| --color-bg         | #fbf6ec              | Page background                      |
| --color-surface    | #fffdf8              | Card background                      |
| --color-text       | #4a3225              | Main text                            |
| --color-border     | #e3d5bf              | Card and input borders               |
| --font-main        | "Outfit", sans-serif | All body text                        |
| --font-display     | "Gloock", serif      | Headings and logo                    |
| --font-size-base   | 1.0625rem (17px)     | Normal text size                     |
| --space-md         | 16px                 | Normal gaps, padding                 |
| --radius           | 24px                 | Card corners                         |
| --card-width       | 420px                | Width of the contact form card       |

Contrast check (WCAG AA needs 4.5:1): main text on background is 11.0:1, muted text on background is 6.4:1, primary on background is 5.3:1, and button text on primary is 5.3:1.

---

## 4. Folder Structure

```plaintext
Activity 6, Lastname - Folder/
├── index.html          (home page)
├── recipes.html
├── budgettips.html
├── blog.html
├── about.html
├── contacts.html
├── HANDOFF.md
├── css/
│   └── style.css
├── js/
│   └── main.js
└── assets/
    ├── images/         (placeholder.png + the six dessert illustrations)
    └── videos/         (six tutorial videos with poster images)
```

---

## 5. Progress Log

- [x] **Week 1:** Folder created, :root tokens added, proposal written
- [x] **Week 2:** Semantic HTML, navigation, form card, centered layout
- [ ] **Week 3:** [To be updated]

---

## 6. Handoff Notes
*Written so another student can continue the work tomorrow.*

- **What is finished:** All six pages share the same header, navigation, main and footer. The recipes page has six cards with videos and full recipes. The contact page has the centered card with image and form. The blog saves visitor posts in the browser (localStorage).
- **What is not finished yet:** none
- **Known problems or bugs:** Blog posts are visible only in the browser that wrote them. Fonts need internet access the first time the page loads.
- **Next steps:** Replace the placeholder contact details, replace placeholder.png with a real photo, and add a gallery page if the instructor asks for one.

---

## 7. Sources and Credits

- Mozilla Developer Network. (n.d.). Basic concepts of flexbox. https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox
- WebAIM. (n.d.). Contrast checker. https://webaim.org/resources/contrastchecker/
- Google Fonts. (n.d.). Gloock and Outfit. https://fonts.google.com/
- Youtube Videos - https://youtu.be/JrUkEV9c3FA?si=JxuQOX1ZmlKJZRwO, https://youtu.be/5sLvOY1PlBQ?si=hILiTcdRD-gg6OHm, https://youtu.be/iTb2H8pl0Jk?si=OyiOw6GC8df3mLII, https://youtu.be/Q__uY8I2bPA?si=8ec5eYFQG_1Hkwfs, https://youtu.be/YTF5H_Guc3M?si=jkhzkXVeRMCAcQIT, https://youtu.be/1DHBWYooT3I?si=uFt6nRbRsTCUCO83
