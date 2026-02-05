document.addEventListener('DOMContentLoaded', () => {
    // Tab Navigation Logic
    const navItems = document.querySelectorAll('.nav-item');
    const views = document.querySelectorAll('.view');
    const pageHeader = document.getElementById('page-header');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();

            // Remove active class from all nav items
            navItems.forEach(nav => nav.classList.remove('active'));

            // Add active class to clicked item
            item.classList.add('active');

            // Get target view id
            const targetId = item.getAttribute('data-tab');

            // Hide all views
            views.forEach(view => view.classList.remove('active-view'));

            // Show target view
            const targetView = document.getElementById(`${targetId}-view`);
            if (targetView) {
                targetView.classList.add('active-view');
            }

            // Update Header Title
            const tabName = item.querySelector('span').textContent;
            pageHeader.textContent = tabName;
        });
    });

    // Set current date
    const dateElement = document.getElementById('current-date');
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    if (dateElement) {
        dateElement.textContent = new Date().toLocaleDateString('en-US', options);
    }

    // --- Quotation Builder Logic ---
    const btnNewQuote = document.getElementById('btn-new-quote');
    const btnBackQuotes = document.getElementById('btn-back-quotes');
    const listContainer = document.getElementById('quotes-list-container');
    const builderContainer = document.getElementById('quote-builder-container');

    if (btnNewQuote && btnBackQuotes) {
        btnNewQuote.addEventListener('click', () => {
            listContainer.classList.add('hidden');
            builderContainer.classList.remove('hidden');
            pageHeader.textContent = "New Quotation";
        });

        btnBackQuotes.addEventListener('click', () => {
            builderContainer.classList.add('hidden');
            listContainer.classList.remove('hidden');
            pageHeader.textContent = "Quotations";
        });
    }

    // Simple Calculation Logic for Builder
    const builderTable = document.getElementById('line-items-body');

    if (builderTable) {
        builderTable.addEventListener('input', (e) => {
            if (e.target.classList.contains('rate') || e.target.classList.contains('qty')) {
                const row = e.target.closest('tr');
                const rate = parseFloat(row.querySelector('.rate').value) || 0;
                const qty = parseFloat(row.querySelector('.qty').value) || 0;
                const totalCell = row.querySelector('.row-total');

                const total = rate * qty;
                totalCell.textContent = total.toFixed(0);

                updateSummary();
            }
        });
    }

    function updateSummary() {
        const rows = document.querySelectorAll('#line-items-body tr');
        let subtotal = 0;

        rows.forEach(row => {
            const val = parseFloat(row.querySelector('.row-total').textContent) || 0;
            subtotal += val;
        });

        const gst = subtotal * 0.18;
        const total = subtotal + gst;

        document.getElementById('summary-subtotal').textContent = `₹ ${subtotal.toLocaleString()}`;
        document.getElementById('summary-gst').textContent = `₹ ${gst.toLocaleString()}`;
        document.getElementById('summary-total').textContent = `₹ ${total.toLocaleString()}`;
    }
});
