// Nhân vật để học sinh chọn. Mỗi nhân vật là một ảnh heroes/<mã>.webp
const HEROES = [['goku', 'Goku'], ['luffy', 'Luffy'], ['naruto', 'Naruto'], ['tanjiro', 'Tanjiro'], ['gojo', 'Gojo'], ['lelouch', 'Lelouch'], ['levi', 'Levi'], ['howl', 'Howl'], ['kirito', 'Kirito'], ['l', 'L'],
  ['sailor-moon', 'Sailor Moon'], ['chihiro', 'Chihiro'], ['mikasa', 'Mikasa'], ['rem', 'Rem'], ['frieren', 'Frieren'], ['violet', 'Violet'], ['saber', 'Saber'], ['yor', 'Yor'], ['mitsuha', 'Mitsuha'], ['kurisu', 'Kurisu']];
const heroName = id => (HEROES.find(h => h[0] === id) || [0, ''])[1];
const heroImg = (id, cls) => heroName(id) ? `<img class="hero ${cls || ''}" src="heroes/${id}.webp" alt="${heroName(id)}">` : '';
