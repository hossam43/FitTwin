# FitTwin (ApexGym): Gym Coaching & 3D Avatar Platform

FitTwin is a gym website where you pick a specialised coach, build a training and nutrition plan, and watch your progress on a 3D avatar. It's built with vanilla HTML, CSS and JavaScript, with Three.js for the 3D parts.

> 🚧 **Work in progress.** The status table below shows what's done.

## 📊 Status

| Page | File | Status |
|---|---|---|
| Home: hero with a rotating 3D anatomy model (GLB) | `index.html` | ✅ Done |
| Coaches: 12 coaches, filters (specialty, service type, level, session, coach, price), profile modal, booking | `pages/coaches.html` | ✅ Done |
| My Plan: multi-step plan builder with an animated background | `pages/plan.html` | ✅ UI done (logic inline) |
| 3D Avatar: fat ↔ fit morph from sliders | `pages/avatar.html` | 🚧 Layout only (`avatar3d.js`, `avatar.js` to do) |
| Progress: logs, badges, challenges | `pages/progress.html` | 🚧 Layout only (`progress.js` to do) |

## 🚀 Run locally

The 3D models are loaded with `fetch`, so use a local server:

```bash
git clone https://github.com/hossam43/FitTwin.git
cd FitTwin
npx serve .
```

## 🛠️ Tech

HTML5, modular CSS (design tokens in `variables.css`), vanilla JavaScript, Three.js r128 + GLTFLoader, GSAP, Blender-exported `.glb` models.

`tools/rename-css-vars.js` is a one-off Node script that migrates short CSS variable names (`--acc`, `--s1`…) to descriptive ones (`--color-accent`, `--color-surface`…): `node tools/rename-css-vars.js css/pages/coaches.css`.

---

## 🗺️ Build plan (original notes)

### Project Overview
FitTwin is an interactive gym website where users can:
- Select specialized coaches
- Create personalized workout and nutrition plans
- Visualize their progress with a 3D avatar
- Track achievements, logs, and challenges

---

## Folder Structure 



FitTwin/
├── index.html
├── pages/
│ ├── coaches.html
│ ├── plan.html
│ ├── avatar.html
│ └── progress.html
├── css/
│ ├── reset.css
│ ├── variables.css
│ ├── typography.css
│ ├── layout.css
│ ├── components.css
│ ├── animations.css
│ └── pages/
├── js/
│ ├── utils/helpers.js
│ ├── core/
│ ├── components/
│ ├── pages/
│ └── data/
└── assets/



---

## Recommended Workflow & Steps

### 1️⃣ Initial Setup
- Add basic **HTML structure** for all pages (`<header>`, `<main>`, `<footer>`).
- Add **placeholder content** (dummy text, placeholder images, buttons) for visual structure.
- Link **CSS and JS files** in HTML.

### 2️⃣ Core CSS & Layout
- Start with `reset.css` and `variables.css` for consistent styles.
- Build **layout.css**:
  - Navbar
  - Hero section
  - Grid layout for pages
- Create **typography.css** for headings, paragraphs, and fonts.
- Add placeholder classes for **components**: buttons, cards, modals, badges.
- Keep animations minimal initially, later use `animations.css` for scroll reveals.

### 3️⃣ Core JS Setup
- Implement **helpers.js** (already done).
- Create **state.js** for global app state and localStorage management.
- Implement **router.js** for simple page navigation using hash routing.
- Create **app.js** to initialize the site (attach events, router, etc.).

### 4️⃣ Pages Development
#### Home (`index.html` + `home.css` + `home.js`)
- Add hero section
- Add features section
- Placeholder for 3D avatar preview (simple box or canvas)

#### Coaches (`coaches.html` + `coaches.css` + `coaches.js`)
- Render coach cards using `coaches.data.js`
- Add filter placeholders (categories, specialties)

#### Plan (`plan.html` + `plan.css` + `plan.js`)
- Add multi-step form placeholders
- Inputs for weight, height, goals, diet preferences

#### Avatar (`avatar.html` + `avatar.css` + `avatar.js`)
- Add 3D canvas placeholder
- Add sliders for fat/muscle input

#### Progress (`progress.html` + `progress.css` + `progress.js`)
- Add sections for logs, badges, and achievements

### 5️⃣ Data & Components
- Fill `coaches.data.js` with sample coaches (8 coaches, 5 categories)
- Build reusable components in `js/components/`:
  - `navbar.js`
  - `coachCard.js`
  - `avatar3d.js` (start with simple Three.js cube or placeholder avatar)

### 6️⃣ Integrate Functionality
- Connect form inputs → state → avatar updates
- Render filtered coaches dynamically
- Implement scroll reveal animations
- Start linking pages with the router

### 7️⃣ Iteration & Polishing
- Replace placeholders with real UI components
- Improve avatar 3D visualization
- Add achievements, challenges, and progress tracking
- Test responsiveness and performance

---

## Tips
- Work **top-down**: HTML → CSS → JS → Data → Interactivity
- Start with **placeholders** to visualize layout and flow
- Use **Git commits per feature** for clear history
- Always test **mobile + desktop views**
- Focus on **MVP** first (basic 3 pages + avatar + plan), then expand

---

## Next Steps
1. Finalize HTML structure with placeholders
2. Style basic layout and components
3. Implement helpers, state, and router
4. Create coach cards and form logic
5. Add initial 3D avatar setup
6. Connect inputs to avatar and state
7. Add animations and polish





----------------------------------------------------------
Case Study: Interactive Gym Coaching & 3D Personal Avatar Experience
1. Project Overview

Goal:
Create a highly engaging website for a gym where users can:

Select specialized coaches
Build personalized fitness and nutrition plans
Visualize their progress with a 3D avatar that reflects body composition
Stay motivated and “hooked” through interactive and gamified elements

Target Users:

Beginners who want guidance on workouts and nutrition
Fitness enthusiasts seeking specialized coaching (e.g., MMA, bodybuilding, gymnastics)
Users motivated by visualizing progress and gamification
2. Key Features
2.1 Coach Selection & Categorization

Description:
Users can choose a coach based on their goals or interests. Coaches are categorized by specialties:

Category	Examples of Coaches	Notes
Weightlifting	Coach A, Coach B	Multiple coaches for popular areas
Gymnastics	Coach C	Single specialized coach
Martial Arts	Coach D (MMA), Coach E (Kickboxing)	Shows skill icons or experience level
Cardio & HIIT	Coach F	
Bodybuilding	Coach G, Coach H	Multiple coaches for user choice

UX Idea:

Each coach has a profile with expertise, certifications, and video demos.
Users can filter by category, experience level, or availability.
Option to “favorite” coaches for easy access.
2.2 Personalized Fitness Plan Form

Purpose:
Collect user data to generate a personalized plan that includes workouts, meal recommendations, and progress tracking.

Form Inputs:

Basic Info: Age, gender, weight, height
Goals: Weight loss, muscle gain, flexibility, endurance
Lifestyle: Daily activity, workout frequency, eating habits
Preferences: Favorite types of exercise, diet restrictions
Body Composition (Optional Advanced Input):
Fat percentage
Muscle mass
Specific body areas (upper/lower body, arms, legs, etc.)
Existing Injuries/Limitations: For safe exercise recommendations

Output:

A structured workout plan
Recommended coach(es)
Nutrition guidance tailored to user preferences
Option to schedule sessions with selected coach
2.3 3D Avatar Personalization

Purpose:
Visual representation of the user’s body that evolves with progress.

Features:

Gender Selection: Male or female base model
Body Fat & Muscle Distribution:
Users input fat percentage
Sliders for localized fat distribution (e.g., upper vs lower body)
Optional muscle mass adjustments
Interactive 3D Model:
Movements (e.g., walking, stretching)
Ability to rotate and zoom
Progress Tracking:
Update model based on user data (weight loss, muscle gain)
Date-stamped history to visualize progress over time

Technical Notes:

Use Three.js or Babylon.js for web-based 3D rendering
Simple, low-poly models for performance
Avatar updates dynamically with input values
2.4 Gamification & Engagement

Purpose:
Keep users motivated and returning to the site.

Ideas:

Progress Milestones: Achievements when hitting weight/muscle goals
Coach Badges: Highlight popular coaches or specialties
Challenges: Weekly or monthly fitness challenges with leaderboard
Avatar Interaction: Users can see “before/after” of their 3D twin
2.5 Data Storage & Updates
User Profile: Stores form inputs, coach selection, and progress
Avatar Data: Map fat/muscle sliders to 3D model morph targets
Workout Logs: Track completed exercises and dates
Nutrition Logs: Optional meal tracking synced with plan
3. User Journey
Sign Up / Login
Select Goal & Input Data (form)
Choose Coach (filtered by category & specialty)
Generate Plan (personalized workout + nutrition)
Visualize Self (3D avatar setup)
Start Workout / Track Progress
Update Avatar (reflect real progress via new measurements)
Engage in Challenges & Achievements
4. Technical Considerations
Front-end: React.js or Vue.js for dynamic form & coach selection
3D Rendering: Three.js / Babylon.js for avatar visualization
Back-end: Node.js or Django with REST API for storing user data and plans
Database: MongoDB or PostgreSQL
Optional: WebSocket for real-time plan updates and avatar animations
5. Next Steps (MVP Version)
Implement coach selection & categorization
Build personalized plan form
Add basic 3D avatar with fat/muscle sliders
Integrate plan + avatar updates
Test user experience and engagement
Add gamification elements after initial feedback

----------------------


HERO SECTION: 


Adjust the modern fitness website hero section with a strong 3D visual impact immediately when the page loads.

The main focus of the hero section should be a smooth 3D body transformation animation. (you can use the space in the hero section)

Concept:
A generic human 3D avatar starts in an overweight / fat body shape.
The avatar then passes through a futuristic scanning portal or transformation ring effect.
After passing through the portal, the same avatar smoothly transforms into a fit, muscular version.

Important requirements:
- Keep the 3D model simple and neutral
- No race-specific, skin-specific, or detailed facial features
- Use a gray clay-style material or matte monochrome material
- Minimal colors, mostly grayscale
- Clean and modern look
- Smooth cinematic animation
- The transformation should feel premium and inspiring
- The effect should immediately communicate fitness transformation

Animation idea:
1. Initial idle pose (overweight avatar)
2. Circular scanning portal appears
3. Light scan moves vertically through the body
4. Portal glow expands
5. Morph animation transitions body from fat to muscular
6. Final confident fit pose

Technical stack:
- HTML / CSS / JavaScript
- Three.js for 3D rendering
- Use GLTF / GLB avatar models
- Use GSAP for smooth timeline animation
- Use morph targets / blend shapes if possible
- Fallback option: crossfade between two meshes

Important:
The 3D part should only be used in the hero section avatar experience.
The rest of the website remains normal front-end HTML/CSS sections.

The result should be lightweight, easy to tweak, and based on free assets.

Preferred free asset sources:
- Sketchfab free models
- Ready Player Me
- Mixamo
- Poly Pizza
- CGTrader free

Deliverables:
- Working Three.js hero section code
- Animation logic
- Instructions for where to download the 3D model
- Required file formats
- Folder structure
- Easy placeholders for swapping future models

-*-------------------------------GYM----------------


Create a premium Coaches Page / Personal Training Page for a modern gym website that matches the existing website theme and design system.

The page should feel high-end, professional, and user-friendly, making visitors immediately trust the coaches and feel confident booking sessions.

Main Goal

The main goal of this page is to help users:

explore available coaches
filter coaches by specialization
understand what each coach offers
book private coaching sessions
clearly distinguish coaching services from gym membership subscriptions

This page is focused on private coaching services, not general gym plans.

Filtering System (Very Important)

Add an advanced filter section at the top of the page.

Users should be able to filter coaches by specialization, including:

Bodybuilding / Weight Training → highest priority, include multiple coaches
Kickboxing / Boxing → fewer coaches
Gymnastics / Flexibility / Mobility → 1–2 coaches

The bodybuilding category should have the most coaches because this is the main business focus.

Additional filters should include:

Online coaching available
Home session available
On-site only
Experience level
beginner
intermediate
advanced
Session type
private 1-on-1
group session
Gender preference (optional)
Price range
Availability / next free slot
Coach Cards (Main Section)

Create beautiful carousel-style coach cards that are visually appealing and modern.

Each card should include:

coach photo
full name
specialization
short bio / tagline
years of experience
rating / reviews
number of completed sessions
session price
badges like:
online
home visit
on-site
languages spoken
next available session
CTA button:
“Book Session”

Optional extra buttons:

View Profile
Message Coach
See Schedule

The cards should feel premium and aligned with the website theme.

Coach Profile Experience

When a user clicks a coach card, create a detailed coach profile experience.

I need your recommendation for the best UX:

Option A — Modal / Popup

A floating modal opens above the page for quick details.

Best for:

fast browsing
quick booking
smooth UX
Option B — Dedicated Coach Page

A separate full coach profile page opens.

This page should include:

larger profile photo
about me section
specialties
transformation results
gallery / progress photos
certifications
coaching philosophy
customer reviews
available time slots
booking system
session packages

Please recommend which option gives the best user satisfaction.

Important Business Logic

Clearly separate:

Gym Membership Plans

These are subscriptions for:

gym access
monthly plans
premium memberships
Private Coaching

This is a completely separate system for:

personal trainer sessions
one-on-one coaching
specialized training
learning specific skills
personalized fitness programs

Users must clearly understand the difference.

Important Coach Information

Each coach profile should clearly show:

does the coach offer home sessions
does the coach offer online coaching
does the coach work only inside the gym
session duration
session frequency recommendations
transformation plans
nutrition guidance availability
personal follow-up support
Goal for User Experience

The page should make the user feel:

trust
professionalism
clarity
excitement to book

The visitor should leave the page fully understanding:

who the coaches are
what they specialize in
how coaching works
how it differs from gym plans
how to book easily

The final result should feel like a premium fitness platform / personal trainer marketplace.

---

## 👤 Author

**Hossam Ayman** · [Portfolio](https://master--hossam-ayman.netlify.app/) · [GitHub](https://github.com/hossam43)
