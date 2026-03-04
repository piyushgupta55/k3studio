export default function PrivacyPolicy() {
    return (
        <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 sm:p-24">
            <div className="max-w-2xl w-full bg-white shadow-xl rounded-2xl p-8 sm:p-12">
                <h1 className="text-3xl font-bold mb-6 text-gray-900">Privacy Policy</h1>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-3 text-gray-800">What data we collect</h2>
                    <p className="text-gray-600 leading-relaxed">
                        We collect information strictly necessary for the operation of k3studio, including your Instagram username, account ID, and messages related to the automation features.
                    </p>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-3 text-gray-800">How we use it</h2>
                    <p className="text-gray-600 leading-relaxed">
                        The data collected is used explicitly to process automated DMs and comment replies on behalf of our users, in order to streamline their Instagram engagement.
                    </p>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-3 text-gray-800">How to delete data</h2>
                    <p className="text-gray-600 leading-relaxed">
                        If you wish to delete your data from our systems, you can deauthorize the application via your Facebook/Instagram settings. Once deauthorized, we receive a callback from Meta and promptly purge your associated data. You may also contact support for manual deletion.
                    </p>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-3 text-gray-800">Contact Us</h2>
                    <p className="text-gray-600 leading-relaxed">
                        If you have any questions or require support, please contact us at: <a href="mailto:support@k3studio.com" className="text-blue-600 hover:text-blue-500 font-medium">support@k3studio.com</a>.
                    </p>
                </section>
            </div>
        </main>
    );
}
