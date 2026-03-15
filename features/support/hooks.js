const { Before } = require('@cucumber/cucumber');
const fs = require('fs');
const path = require('path');

const dataFile = path.join(process.cwd(), 'data', 'todos.json');

Before(function () {
  // 매 시나리오 전에 데이터 파일 초기화
  const dir = path.dirname(dataFile);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(dataFile, JSON.stringify([], null, 2));
});
