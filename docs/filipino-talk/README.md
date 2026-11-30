# English and Filipino Talk support

## Status

**Under development.** English and Filipino card labels, category text, controls and category-aware phrases are implemented in the Talk section. Filipino text-to-speech is not bundled with the application: it relies on a Filipino/Tagalog voice installed in the browser's device speech engine. The development browser checked for this feature only exposed English voices, so Filipino audio has not yet been confirmed on a target device.

Until a matching `fil` or `tl` voice is available, the app keeps the selected words visible and reports that Filipino speech is unavailable. It does not intentionally read Filipino text using an English voice.

## User experience

- The English/Filipino switch is inside Talk; schedules, settings and other app screens remain in English.
- Changing the language updates the Talk card labels, categories, controls and phrase text.
- Tapping a card speaks its label in the selected language when a matching voice is installed.
- The sentence bar builds a grammatical phrase based on card category. For example, selecting Water, Milk and Rice produces “I want water, milk, and rice” or “Gusto ko po ng tubig, gatas, at kanin.”
- Emotions, activities and needs use different sentence patterns. Empty sentence-bar prompts also change with the selected category.
- Staff-entered custom cards require English and Filipino labels in the app.

## Implementation outline

1. Added Filipino labels for the built-in cards and stored custom-card translations in `picture_cards.label_fil`.
2. Added an idempotent database schema migration that adds `label_fil` and backfills existing shared default cards. Run `npm run db:schema` when updating an existing local database.
3. Passed the translation through the shared API type, request validation, repository and card-management form.
4. Added the Talk language selector and category-aware phrase builder in [ChildView.tsx](../../apps/web/src/ChildView.tsx) and [talkPhrase.ts](../../apps/web/src/lib/talkPhrase.ts).
5. Set speech utterance language to `en-US` or `fil-PH`; select a matching installed `en`, `fil` or `tl` voice. If a Filipino voice is unavailable, show the phrase and an explanatory status instead.

## Verification

Run the web checks:

```sh
npm run test -w @starter/web
npm run build -w @starter/web
```

The phrase tests cover food lists, emotions, activities, needs, and category-specific placeholders. Browser tests mock the available speech voices to check language selection; they do not prove audible speech from physical speakers.

## Remaining work

1. Install or enable a Filipino/Tagalog speech voice on each intended child-facing device and browser, if that platform provides one.
2. Test card taps and complete phrases with audible speech on the target phone/tablet browsers, including a device without a Filipino voice.
3. Have a fluent Filipino speaker review the built-in translations and phrase templates before using them with children.

If a target device cannot provide a Filipino system voice, this device-voice approach cannot supply Filipino audio by itself. A future alternative would need a separate decision about an offline voice engine or a third-party TTS service and its licensing, deployment, cost and privacy implications.
