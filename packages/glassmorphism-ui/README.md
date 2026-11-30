# @02-wooki/glassmorphism-ui

Wooki Drive에서 쓰는 리퀴드 글래스 React 디자인 시스템.

```bash
npm install @02-wooki/glassmorphism-ui
```

```jsx
import '@02-wooki/glassmorphism-ui/styles.css';
import { Button, Dialog, Glass } from '@02-wooki/glassmorphism-ui';
```

React 19 이상이 peer dependency 다. 굴절(SVG 필터) 효과는 Chromium 계열에서만 켜지고, 다른 브라우저는 블러 유리로 내려간다.

## 구성

- **atoms** — Glass, Button, IconButton, GlassIconButton, Input, TextArea, Checkbox, Switch, Badge, Divider, Spinner
- **molecules** — SegmentedControl, Card, TextField
- **organisms** — Section, Dialog, Menu, Toast
- **lib** — useGlassRefraction, getGlassQuality, subscribeGlassQuality, cx

## 개발

```bash
npm run build      # dist/index.js, dist/styles.css
npm publish        # prepublishOnly 가 빌드를 먼저 돌린다
```

모노레포 안의 앱은 `wooki-source` 조건으로 `src/` 를 바로 불러온다.
