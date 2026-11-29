import json,pathlib
root=pathlib.Path(__file__).resolve().parents[1];d=json.loads((root/'data'/'photos.json').read_text())['photos']
rows={}
for key,p in d.items():rows.setdefault(p['file'],{'p':p,'used':[]})['used'].append(key)
lines=['# קרדיטים לתמונות','',f'עודכן: 29.11.2026. {len(rows)} קובצי צילום ראשיים ייחודיים; כל תמונה נשמרה גם כתמונה ממוזערת. ההמרה ל־WebP והחיתוך לתמונה ממוזערת בוצעו בפרויקט.','', 'במסעדות מסומנת בממשק "תמונת המחשה" משום שהתצלום מציג אוכל מהסוג המתאים, ולא את העסק. בתצלומי תחנות אחדים מוצג אתר סמוך לתחנה.','', '| מקום / שימוש | קובץ מקומי | מקור | יוצר | רישיון | דרישות ייחוס |','|---|---|---|---|---|---|']
for file,row in sorted(rows.items()):
 p=row['p'];used=', '.join(row['used']);title=p['title'].replace('|','\\|');artist=p['photographer'].replace('|','\\|').replace('\n',' ');lic=p['license'];
 lines.append(f"| {used} — {title} | `{file}` | [Wikimedia Commons]({p['sourceUrl']}) | {artist} | [{lic}]({p['licenseUrl']}) | שם היוצר, שם הקובץ, קישור למקור ולרישיון; לציין הקטנה וחיתוך |")
lines+=['','## חוסרים שנותרו','', '- אין צילום מורשה של כל אחת מ־11 המסעדות עצמן; התמונות שלהן הן תמונות המחשה של סוגי אוכל.','- צילום Time Out Market עצמו לא אותר; מוצגת תמונת המתחם Maremagnum הסמוך עם סימון מפורש.','- צילום Camp Nou הוא צילום ארכיוני משנת 2014 ואינו מציג בהכרח את מצב האצטדיון בדצמבר 2026.','- תמונות התחנות מציגות בחלקן את האתר או השכונה הסמוכים, לא את עמוד התחנה הפיזי.','', 'איור ברצלונה המקורי (`assets/barcelona-illustration.svg`) ואייקון האפליקציה נוצרו בפרויקט. גופן Heebo מופץ לפי רישיון SIL Open Font License שב־`assets/fonts/LICENSE.txt`.']
(root/'IMAGE_CREDITS.md').write_text('\n'.join(lines)+'\n')
print(len(rows),'unique files',len(d),'uses')
