export const PrivacyPolicyApp = () => {
    return (
        <div className="mx-auto w-full">
            <article className="space-y-6">
                <header className="space-y-3 sm:space-y-4">
                    <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Privacy Policy</h1>

                    <p className="text-sm text-gray-500">Last updated: December 29, 2026</p>

                    <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
                        This Privacy Policy applies to the <span className="font-medium">My Saved Places</span> mobile
                        application.
                    </p>
                </header>

                <section className="space-y-3 sm:space-y-4">
                    <h2 className="text-lg font-semibold sm:text-xl">Overview</h2>

                    <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
                        This application respects your privacy. It has no user accounts and no servers of its own, and
                        we do not use advertising SDKs, third-party analytics SDKs, or tracking technologies in the
                        mobile app.
                    </p>

                    <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
                        Data you create in the app is stored on your device and, on iOS 17 or later with iCloud turned
                        on, is synchronized with your private iCloud account. Some features you actively use, such as
                        place search, map display, and opening or sharing a destination, send the minimum necessary
                        search text, coordinates, or technical request data to the relevant service providers.
                    </p>
                </section>

                <section className="space-y-3 sm:space-y-4">
                    <h2 className="text-lg font-semibold sm:text-xl">Data Storage</h2>

                    <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
                        The app lets you save locations (&quot;saved places&quot;) with names, notes, and icons,
                        organize them into lists and trips, pin and archive them, and choose preferred external apps. It
                        also keeps your recent searches, the last map position, and settings such as the app language,
                        theme, and map style. All of this is stored on your device.
                    </p>

                    <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
                        On iOS 17 or later, when you are signed in to iCloud and iCloud is turned on for the app, the
                        app stores your saved places and lists in your private iCloud account using Apple&apos;s
                        CloudKit, to keep them in sync across your Apple devices and to keep them when you reinstall the
                        app or switch devices. Selected apps, recent searches, and settings stay on the device. You can
                        turn sync off for the app in the iCloud settings of your device.
                    </p>

                    <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
                        If you sign out of iCloud or switch to another Apple ID on the device, the saved places and
                        lists of the previous account are removed from the device. They stay in that account&apos;s
                        iCloud and come back when you sign in to it again.
                    </p>

                    <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
                        The developer of this app does not have access to this data.
                    </p>
                </section>

                <section className="space-y-3 sm:space-y-4">
                    <h2 className="text-lg font-semibold sm:text-xl">Location Access</h2>

                    <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
                        The app may ask for access to your device&apos;s location to show your current position on the
                        map and help you choose places.
                    </p>

                    <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
                        Your current location is used on the device. We do not upload it to any server for storage,
                        advertising, analytics, tracking, or profiling. The app also checks on the device whether you
                        are in mainland China, so that places open at the right spot in map apps that use Chinese map
                        coordinates there. The result of this check is not sent anywhere.
                    </p>
                </section>

                <section className="space-y-3 sm:space-y-4">
                    <h2 className="text-lg font-semibold sm:text-xl">Search, Maps, and Third-Party Services</h2>

                    <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
                        Place search uses Apple Maps search provided by Apple. The search text and the center of the
                        visible map are sent to Apple only to return matching places, with nearby results first.
                        Apple&apos;s handling of this data is governed by Apple&apos;s privacy policy.
                    </p>

                    <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
                        The app loads map styles and map tiles from OpenFreeMap so the map can be displayed. These
                        requests include the map area being displayed and standard technical request data, such as your
                        IP address.
                    </p>

                    <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
                        When you choose to open a location in another app or service, such as Apple Maps, Google Maps,
                        Amap, Baidu Maps, Waze, Uber, Lyft, Yandex Maps, Yandex Go, MAPS.ME, or OpenStreetMap, the
                        coordinates of that place are passed to that app or service. Their handling of that data is
                        governed by their own privacy policies and terms.
                    </p>
                </section>

                <section className="space-y-3 sm:space-y-4">
                    <h2 className="text-lg font-semibold sm:text-xl">Sharing Places and Lists</h2>

                    <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
                        You can share a place or a list as a link or a QR code. A shared place includes its name,
                        coordinates, and icon. A shared list includes its name and icon, and the names, coordinates, and
                        icons of its places. Notes are never included.
                    </p>

                    <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
                        You can also copy or share a link that opens a place in another map service. Such a link
                        contains the coordinates of the place. The app shares data only when you do it yourself, and
                        only with the people or apps you choose.
                    </p>

                    <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
                        You can export all your saved places and lists to a KML file. The file includes the names,
                        notes, and coordinates of your places and the names of your lists. It is created on your device
                        and saved only where you choose. Files you import are read on your device and are not uploaded.
                    </p>
                </section>

                <section className="space-y-3 sm:space-y-4">
                    <h2 className="text-lg font-semibold sm:text-xl">In-App Purchases</h2>

                    <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
                        The app offers optional one-time purchases to support its development. They do not unlock any
                        features. Purchases are processed by the App Store. The app receives only the result of a
                        purchase and never your payment details.
                    </p>
                </section>

                <section className="space-y-3 sm:space-y-4">
                    <h2 className="text-lg font-semibold sm:text-xl">Data Sharing</h2>

                    <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
                        We do not sell your personal data. We transmit only the limited information necessary for
                        features you actively use, such as place search, map display, iCloud synchronization, opening a
                        destination in another app, and sharing a place or a list. This may include search text,
                        coordinates, and technical request data.
                    </p>
                </section>

                <section className="space-y-3 sm:space-y-4">
                    <h2 className="text-lg font-semibold sm:text-xl">Children&apos;s Privacy</h2>

                    <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
                        This app does not knowingly collect personal information from children.
                    </p>
                </section>

                <section className="space-y-3 sm:space-y-4">
                    <h2 className="text-lg font-semibold sm:text-xl">Changes to This Policy</h2>

                    <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
                        We may update this Privacy Policy in the future. Any changes will be reflected on this page.
                    </p>
                </section>

                <section className="space-y-3 sm:space-y-4">
                    <h2 className="text-lg font-semibold sm:text-xl">Contact</h2>

                    <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
                        If you have any questions about this Privacy Policy, you can contact us at:
                    </p>

                    <p className="font-medium break-all text-gray-900">oskolsky.maxim@gmail.com</p>
                </section>
            </article>
        </div>
    )
}
