const button = document.getElementById('action-button');
const body = document.body;
const container = document.getElementById('main-container');

button.addEventListener('click', () => {
    // 背景のモードを切り替え
    body.classList.remove('mode-normal');
    body.classList.add('mode-crazy');

    // UIの中身を「あいうえお」縦並びに書き換え
    const chars = ['こうた', 'りゅうせい', 'てるま', 'しょうえい', '大好き♡♡'];
    
    // コンテナの中を空にする
    container.innerHTML = '';
    
    // 新しいリストを作成
    const listDiv = document.createElement('div');
    listDiv.className = 'vertical-list';

    chars.forEach(char => {
        const item = document.createElement('div');
        item.className = 'fake-button';
        item.textContent = char;
        listDiv.appendChild(item);
    });

    container.appendChild(listDiv);
});