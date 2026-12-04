// ProCVX - UI integration helpers
(function (global) {
    function createIcons(root) {
        if (!global.ProCVXIcons) return;
        try {
            global.ProCVXIcons.createIcons(root ? { root } : undefined);
        } catch (error) {
            // Icon rendering is optional and must not block the editor.
        }
    }

    // Small non-blocking notification (replaces window.alert).
    // type: 'success' | 'error' | 'info'
    // action (optional): { label, href } renders a link inside the toast;
    // { label, onClick } renders a button. An action with undo: true marks an "Undo" toast:
    // only the newest one is kept, because an older one would restore a state from before
    // later changes. Other toasts never remove it.
    function toast(message, type = 'info', duration = 3500, action = null) {
        const region = global.document.getElementById('toast-region');
        if (!region || !message) return;
        const el = global.document.createElement('div');
        el.className = `toast toast-${type}`;
        el.setAttribute('role', type === 'error' ? 'alert' : 'status');
        el.textContent = message;
        // action: one {label, onClick} / {label, href}, or a list of them
        const actions = Array.isArray(action) ? action : action ? [action] : [];
        if (actions.some(a => a.undo)) {
            region.querySelectorAll('.toast-undo').forEach(old => old.remove());
            el.classList.add('toast-undo');
        }
        actions.forEach(a => {
            if (a.onClick) {
                const button = global.document.createElement('button');
                button.type = 'button';
                button.className = 'toast-action';
                button.textContent = a.label;
                button.addEventListener('click', e => {
                    e.stopPropagation();
                    el.remove();
                    a.onClick();
                });
                el.append(' ', button);
            } else if (a.href) {
                const link = global.document.createElement('a');
                link.className = 'toast-action';
                link.href = a.href;
                link.target = '_blank';
                link.rel = 'noopener';
                link.textContent = a.label;
                link.addEventListener('click', e => e.stopPropagation());
                el.append(' ', link);
            }
        });
        region.appendChild(el);
        // Next frame so the CSS transition runs
        global.requestAnimationFrame(() => el.classList.add('visible'));
        const remove = () => {
            el.classList.remove('visible');
            global.setTimeout(() => el.remove(), 250);
        };
        // The countdown pauses while the pointer or the keyboard focus is on the toast,
        // so there is time to read it and reach its buttons
        let remaining = type === 'error' ? Math.max(duration, 6000) : duration;
        let startedAt = 0;
        let timer = null;
        const resume = () => {
            if (timer !== null) return;
            startedAt = Date.now();
            timer = global.setTimeout(remove, remaining);
        };
        const pause = () => {
            if (timer === null) return;
            global.clearTimeout(timer);
            timer = null;
            remaining = Math.max(1500, remaining - (Date.now() - startedAt));
        };
        el.addEventListener('mouseenter', pause);
        el.addEventListener('mouseleave', resume);
        el.addEventListener('focusin', pause);
        el.addEventListener('focusout', resume);
        resume();
        // A plain message closes on click; one with actions only through its buttons or the timer
        if (actions.length === 0) el.addEventListener('click', remove);
    }

    global.ProCVXUI = Object.freeze({ createIcons, toast });
})(window);
