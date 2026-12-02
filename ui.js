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
    // { label, onClick } renders a button (e.g. "Undo"). Only the newest undo toast is kept:
    // an older one would restore a state from before later changes.
    function toast(message, type = 'info', duration = 3500, action = null) {
        const region = global.document.getElementById('toast-region');
        if (!region || !message) return;
        const el = global.document.createElement('div');
        el.className = `toast toast-${type}`;
        el.setAttribute('role', type === 'error' ? 'alert' : 'status');
        el.textContent = message;
        // action: one {label, onClick} / {label, href}, or a list of them
        const actions = Array.isArray(action) ? action : action ? [action] : [];
        if (actions.some(a => a.onClick)) {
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
        global.setTimeout(remove, type === 'error' ? Math.max(duration, 6000) : duration);
        el.addEventListener('click', remove);
    }

    global.ProCVXUI = Object.freeze({ createIcons, toast });
})(window);
