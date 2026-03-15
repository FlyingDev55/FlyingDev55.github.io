# 📸 Fotogram -- Photo Gallery

Ein interaktives Fotogalerie-Projekt mit dynamischem Rendering,
Detailansicht und vollständiger Tastatursteuerung.

Dieses Projekt wurde gemäß der vorgegebenen Checkliste umgesetzt.

---

## 🎨 Design & Layout

- Umsetzung basiert auf der bereitgestellten Figma-Vorlage
- Struktur des Wireframes wurde eingehalten
- Pixelgenaue Umsetzung ist **nicht erforderlich**
- Designabweichungen sind erlaubt, solange die Wireframe-Struktur
  erhalten bleibt

---

## 🚀 Features & User Stories

### 🖼️ User Story 1 -- Thumbnail Galerie

> Als Besucher der Seite möchte ich die Fotogalerie in kleiner Vorschau sehen,
> damit ich mir einen schnellen Überblick über die Bilder verschaffen kann.

✔ Alle Fotos werden dynamisch über JavaScript gerendert.
✔ Anzeige auf der Seite in einem kleinen Format (Thumbnail).
✔ Fotos haben einen hover Effekt.

---

### 🔍 User Story 2 -- Großansicht

> Als Besucher möchte ich ein Foto durch Anklicken in großer Ansicht öffnen können,
> damit ich Details besser erkennen kann.

✔ Klick auf Thumbnail öffnet das Bild in einer **Großansicht(Modal/Dialog)**\
✔ Optimaler Platz wird für die Darstellung genutzt

---

### ⬅️➡️ User Story 3 -- Navigation in der Großansicht

> Als Besucher möchte ich in der Großansicht nach links und rechts klicken können,
> um zum vorherigen oder nächsten Bild zu gelangen,
> damit ich die Galerie bequem durchblättern kann.

✔ Navigation über **Vorwärts- und Rückwärts-Buttons**
✔ Buttons sind **fest positioniert (fixed)**
✔ Großansicht kann geschlossen werden durch:

- Klick auf Hintergrund
- Klick auf Schließen-Button

✔ Vollständige **Tastaturbedienbarkeit**:

- ← vorheriges Bild
- → nächstes Bild
- ESC schließen

---

### ⚡ User Story 4 -- Performance

> Als Besucher möchte ich, dass die Seite ein flüssiges Erlebnis bietet
> und die Fotos schnell laden.

✔ Bilder sind komprimiert.
✔ Maximale Dateigröße: **500kb pro Bild**

---

## 🛠️ Technologien

- HTML5
- CSS3
- JavaScript (Vanilla JS)

---

## 🎯 Ziel des Projekts

- Dynamisches Rendering mit JavaScript verstehen
- Modal-Logik und Zustandsverwaltung implementieren
- Tastatur-Events integrieren
- Performance-Optimierung bei Bildern anwenden

---

## Nice to Haves

- Bilder zu Favoriten hinzufügen mit einem fav-icon an den Bildern
- Verschiedene Kategorien, darunter auch die Favoriten
- Kategorien erstellen und löschen
- Bilder zu Kategorien hinzufügen
- Dialog mit Pfeiltasten steuern
- File-Upload

## 👨‍💻 Autor

Sahin Varol
