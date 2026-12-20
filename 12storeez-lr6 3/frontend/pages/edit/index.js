import { store } from '../../data/store.js';
import { HeaderComponent } from '../../components/header/index.js';
import { showToast } from '../../components/toast/index.js';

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
          <p class="edit-note">Заполните данные товара и нажмите «Сохранить». Изменения будут отправлены на сервер.</p>
          <div id="edit-actions"></div>
        </form>`}
      </main>`);
    if (product || !this.id) {
      const actions = document.getElementById('edit-actions');
      actions.innerHTML = '<button class="btn btn-dark me-2" type="submit">Сохранить</button><button class="btn btn-outline-dark" type="button" id="cancel-edit">Отмена</button>';
      actions.querySelector('#cancel-edit').addEventListener('click', () =>
        this.navigate(product ? `/product/${product.id}` : '/catalog'));
      this.parent.querySelector('.edit-form').addEventListener('submit', async (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const data = Object.fromEntries(form.entries());
        data.title = data.title.trim();
        data.category = data.category.trim();
        data.price = Number(data.price);
        data.color = data.color.trim();
        data.material = data.material.trim();
        data.sizes = data.sizes.split(',').map(x => x.trim()).filter(Boolean);
        data.description = data.description.trim();
        data.image = data.image.trim();
        if (!data.title || !data.category || !Number.isFinite(data.price) || data.price <= 0) {
          showToast('Заполните название, категорию и укажите цену больше нуля');
          return;
        }
        try {
          const saved = this.id ? await store.update(this.id, data) : await store.add(data);
          showToast('Товар сохранён');
          this.navigate(`/product/${saved.id}`);
        } catch (error) { showToast(error.message); }
      });
    }
  }

  escape(value) {
    return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
}
