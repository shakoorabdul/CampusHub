.hero {
  background: linear-gradient(135deg, var(--primary), var(--primary-light));
  color: #ffffff;
  border-radius: var(--radius);
  border-bottom: 5px solid var(--accent);
  padding: 2rem 2.25rem;
  margin-bottom: 1.75rem;
  box-shadow: var(--shadow);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.5rem;
}

.heroTitle {
  font-size: 2rem;
  margin-bottom: 0.4rem;
}

.heroSubtitle {
  font-size: 0.98rem;
  opacity: 0.92;
  max-width: 560px;
}

.statsRow {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.statBox {
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 12px;
  padding: 0.65rem 1rem;
  min-width: 96px;
  text-align: center;
}

.statNum {
  display: block;
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--accent);
}

.statLabel {
  font-size: 0.76rem;
  opacity: 0.92;
}

.alertBanner {
  background-color: #dcfce7;
  border: 1px solid #86efac;
  border-left: 5px solid #16a34a;
  color: #166534;
  padding: 0.85rem 1.1rem;
  border-radius: 10px;
  margin-bottom: 1.5rem;
  font-weight: 600;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.dismissBtn {
  background: transparent;
  border: none;
  color: #166534;
  font-weight: 700;
  cursor: pointer;
}

.mainGrid {
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  gap: 1.5rem;
  align-items: start;
}

.panel {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-top: 4px solid var(--primary-light);
  border-radius: var(--radius);
  padding: 1.5rem;
  box-shadow: var(--shadow);
}

.topGap {
  margin-top: 1.5rem;
}

.panelHeader {
  margin-bottom: 1rem;
}

.panelTitle {
  font-size: 1.25rem;
  color: var(--primary);
  margin-bottom: 0.25rem;
}

.panelHint {
  font-size: 0.88rem;
  color: var(--text-muted);
  margin-bottom: 1rem;
}

.filterBar {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
}

.searchInput {
  width: 100%;
  padding: 0.58rem 0.95rem;
  border: 1px solid var(--border-color);
  border-radius: 999px;
  font-size: 0.9rem;
}

.pillRow {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.pill {
  padding: 0.38rem 0.85rem;
  border-radius: 999px;
  border: 1px solid var(--border-color);
  background-color: #f3effd;
  color: var(--primary);
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
}

.pillActive {
  background-color: var(--primary-light);
  color: #ffffff;
  border-color: var(--primary-light);
}

.checkboxLabel {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.85rem;
  color: var(--text-muted);
  cursor: pointer;
}

.emptyBox {
  border: 1px dashed var(--border-color);
  border-radius: 10px;
  padding: 1.75rem;
  text-align: center;
  color: var(--text-muted);
}

.resetBtn {
  margin-top: 0.75rem;
  background-color: var(--primary-light);
  color: #ffffff;
  border: none;
  padding: 0.45rem 1rem;
  border-radius: 999px;
  font-weight: 600;
  cursor: pointer;
}

.bookList {
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
}

.bookCard {
  border: 1px solid var(--border-color);
  border-left: 4px solid var(--primary-light);
  border-radius: 10px;
  padding: 1rem 1.1rem;
  background-color: #faf8ff;
}

.bookTop {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.courseTag {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--primary-light);
}

.bookTitle {
  font-size: 1.05rem;
  color: var(--text-main);
  margin: 0.2rem 0;
}

.bookMeta {
  font-size: 0.84rem;
  color: var(--text-muted);
}

.stockBadge {
  font-size: 0.76rem;
  font-weight: 700;
  padding: 0.22rem 0.65rem;
  border-radius: 999px;
  white-space: nowrap;
}

.inStock {
  background-color: #dcfce7;
  color: #166534;
  border: 1px solid #86efac;
}

.outStock {
  background-color: #fee2e2;
  color: #b91c1c;
  border: 1px solid #fca5a5;
}

.bookActions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  margin-top: 0.85rem;
}

.holdBtn {
  background-color: var(--primary-light);
  color: #ffffff;
  border: none;
  padding: 0.45rem 0.95rem;
  border-radius: 999px;
  font-size: 0.83rem;
  font-weight: 600;
  cursor: pointer;
}

.holdBtn:hover:not(:disabled) {
  background-color: var(--primary);
}

.holdBtn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.releaseBtn {
  background-color: #fee2e2;
  color: #b91c1c;
}

.releaseBtn:hover {
  background-color: #fecaca !important;
}

.checklistBtn {
  background-color: var(--accent-soft);
  color: #b45309;
  border: 1px solid #fcd34d;
  padding: 0.43rem 0.85rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 700;
  cursor: pointer;
}

.bookingForm {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.fieldLabel {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--text-main);
}

.selectInput,
.textInput {
  padding: 0.55rem 0.75rem;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  font-size: 0.9rem;
  background-color: #ffffff;
}

.errorText {
  color: #b91c1c;
  font-size: 0.82rem;
  font-weight: 600;
}

.bookRoomBtn {
  margin-top: 0.25rem;
  background: linear-gradient(135deg, var(--primary), var(--primary-light));
  color: #ffffff;
  border: none;
  padding: 0.65rem 1rem;
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
}

.subHeader {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.homeLink {
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--primary-light);
}

.emptySmall {
  font-size: 0.88rem;
  color: var(--text-muted);
}

.reservationList {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.reservationItem {
  border: 1px solid var(--border-color);
  border-left: 4px solid var(--accent);
  border-radius: 10px;
  padding: 0.85rem 0.95rem;
  background-color: #fffdf8;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
}

.resRoom {
  font-weight: 700;
  font-size: 0.95rem;
  color: var(--text-main);
}

.resMeta {
  font-size: 0.82rem;
  color: var(--text-muted);
}

.resNote {
  font-size: 0.8rem;
  color: var(--primary-light);
  font-weight: 600;
  margin-top: 0.15rem;
}

.cancelBtn {
  background-color: #fee2e2;
  color: #b91c1c;
  border: none;
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
}

@media (max-width: 900px) {
  .mainGrid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .hero {
    padding: 1.5rem 1.15rem;
  }

  .heroTitle {
    font-size: 1.55rem;
  }
}
