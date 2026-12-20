import { store } from '../../data/store.js';
import { HeaderComponent } from '../../components/header/index.js';
import { ButtonComponent } from '../../components/button/index.js';

export class EditPage {
  constructor(parent, id, navigate) { this.parent = parent; this.id = id; this.navigate = navigate; }

  render() {
    this.parent.innerHTML = '';
    const product = this.id ? store.getById(this.id) : null;
    new HeaderComponent(this.parent).render(this.id ? 'Редактирование товара' : 'Добавление товара', () => this.navigate('/catalog'));
    this.parent.insertAdjacentHTML('beforeend', `
      <main class="container py-5 edit-page">
        <p class="s-title mb-3">${this.id ? 'Редактирование' : 'Новый товар'}</p>
        <h1 class="edit-heading">${this.id ? 'Данные товара' : 'Добавить товар'}</h1>
        ${!product && this.id ? '<div class="s-empty">Товар не найден</div>' : `
        <form class="edit-form">
          <div class="row g-4">
            <div class="col-md-6"><label>Название товара<input class="form-control" name="title" value="${this.escape(product?.title || '')}" placeholder="Название товара"></label></div>
            <div class="col-md-6"><label>Категория<input class="form-control" name="category" value="${this.escape(product?.category || '')}" placeholder="Категория"></label></div>
            <div class="col-md-6"><label>Цена<input class="form-control" name="price" type="number" value="${product?.price ?? ''}" placeholder="Цена"></label></div>
            <div class="col-md-6"><label>Цвет<input class="form-control" name="color" value="${this.escape(product?.color || '')}" placeholder="Цвет"></label></div>
            <div class="col-md-6"><label>Материал<input class="form-control" name="material" value="${this.escape(product?.material || '')}" placeholder="Материал"></label></div>
            <div class="col-md-6"><label>Размеры<input class="form-control" name="sizes" value="${this.escape((product?.sizes || []).join(', '))}" placeholder="XS, S, M, L"></label></div>
            <div class="col-12"><label>Описание<textarea class="form-control" name="description" rows="4" placeholder="Описание товара">${this.escape(product?.description || '')}</textarea></label></div>
            <div class="col-12"><label>Изображение (путь к файлу)<input class="form-control" name="image" value="${this.escape(product?.image || '')}" placeholder="images/dress.svg"></label></div>
          </div>
          <p class="edit-note">В лабораторной работе №5 поля формы доступны для ввода, но сохранение будет реализовано в лабораторной работе №6.</p>
          <div id="edit-actions"></div>
        </form>`}
      </main>`);
    if (product || !this.id) {
      new ButtonComponent(document.getElementById('edit-actions')).render(
        { id: 'cancel-edit', text: 'Назад к каталогу', variant: 'outline' },
        () => this.navigate(product ? `/product/${product.id}` : '/catalog'));
    }
  }

  escape(value) {
    return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
}
