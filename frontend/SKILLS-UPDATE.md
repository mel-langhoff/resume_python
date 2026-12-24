# Expanded portfolio skills

Replaces only src/data/resume.js, based on the previously delivered updated
résumé dataset. The PDF, page components, design, other routes, and all
professional experience/projects/education/profile/interests remain unchanged.

The searchable accordion now contains 16 categories and 82 topic groups.
Established work, previously listed skills, and current product-development
methods are included; ongoing research and advanced ML training experiments
are clearly labeled as active exploration, not mastered credentials.

Install in Windows Git Bash:

```bash
cd ~/Documents/coding_projects/resume_python/frontend
unzip -o ~/Downloads/Mel-Langhoff-Expanded-Skills.zip -d .
npm run dev
```

If you have independently edited your résumé data since the previous package,
back it up or copy only the new skillCategories export. Review the detailed
inventory to remove anything that does not reflect your own actual experience
or exploration. No dependencies or route changes.

Verification: node syntax check, exact equality of all non-skill data exports,
all PDF skill strings retained, unique category IDs and compatible group shape.
No full Vite build was available here.
