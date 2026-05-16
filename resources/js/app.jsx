import '../css/app.css';
import './bootstrap';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { ClerkProvider } from '@clerk/clerk-react';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';
const clerkPubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.jsx`,
            import.meta.glob('./Pages/**/*.jsx'),
        ),
    setup({ el, App, props }) {
        const root = (
            <ClerkProvider publishableKey={clerkPubKey}>
                <App {...props} />
            </ClerkProvider>
        );

        if (import.meta.env.SSR) {
            hydrateRoot(el, root);
            return;
        }

        createRoot(el).render(root);
    },
    progress: {
        color: '#4B5563',
    },
});
