# Arabic Translation System

This project now includes full Arabic translation support with RTL (Right-to-Left) layout capabilities.

## Features

- ✅ Complete Arabic translations for all pages
- ✅ RTL layout support
- ✅ Language switcher in header
- ✅ Persistent language selection (localStorage)
- ✅ Automatic document direction and language attributes
- ✅ Arabic-friendly fonts and styling

## How to Use

### Language Switcher
- Click the language button in the header to switch between English and Arabic
- The selection is automatically saved and persists across browser sessions

### Adding New Translations

1. **Add to English translations** (`src/locales/en.json`):
```json
{
  "newSection": {
    "title": "New Section Title",
    "description": "New section description"
  }
}
```

2. **Add to Arabic translations** (`src/locales/ar.json`):
```json
{
  "newSection": {
    "title": "عنوان القسم الجديد",
    "description": "وصف القسم الجديد"
  }
}
```

3. **Use in components**:
```tsx
import { useLanguage } from '../contexts/LanguageContext';

const MyComponent = () => {
  const { t } = useLanguage();
  
  return (
    <div>
      <h1>{t('newSection.title')}</h1>
      <p>{t('newSection.description')}</p>
    </div>
  );
};
```

## File Structure

```
src/
├── locales/
│   ├── en.json          # English translations
│   └── ar.json          # Arabic translations
├── contexts/
│   └── LanguageContext.tsx  # Language management
└── components/
    └── LanguageSwitcher.tsx # Language toggle button
```

## RTL Support

The system automatically:
- Sets `dir="rtl"` on the document when Arabic is selected
- Applies RTL-specific CSS styles
- Adjusts layout components for right-to-left reading

## Current Translation Coverage

- ✅ Header navigation
- ✅ Home page (all sections)
- ✅ Services page
- ✅ Contact page (form and info)
- ✅ FAQ page
- ✅ Pricing page
- ⏳ About, Industries, Process, Portfolio, Testimonials pages (can be added as needed)

## Technical Details

- Uses React Context for state management
- Supports nested translation keys (e.g., `home.hero.title`)
- Fallback to English if Arabic translation is missing
- Type-safe with TypeScript
- Responsive design works in both languages