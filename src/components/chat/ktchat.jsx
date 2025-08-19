import React, { useEffect, useState } from 'react';
import img from '../../assets/images/home/KeytimeChat.svg'
const ChatComponent = () => {
    const [key, setKey] = useState(0); // state to force re-render

    useEffect(() => {
        // Function to load the Eazy chat script
        const loadEazyChat = () => {
            !function (e, n, t, r) {
                function s() {
                    try {
                        var e;
                        if ((e = "string" === typeof this.response ? JSON.parse(this.response) : this.response).url) {
                            var t = n.getElementsByTagName("script")[0],
                                r = n.createElement("script");
                            r.async = true;
                            r.src = e.url;
                            t.parentNode.insertBefore(r, t);
                        }
                    } catch (e) { }
                }
                var o, a, p, i = [], c = [];
                e[t] = {
                    init: function () {
                        o = arguments;
                        var e = {
                            then: function (n) { return c.push({ type: "t", next: n }), e },
                            catch: function (n) { return c.push({ type: "c", next: n }), e }
                        };
                        return e;
                    },
                    on: function () { i.push(arguments); },
                    render: function () { a = arguments; },
                    destroy: function () { p = arguments; }
                };
                e.__onWebMessengerHostReady__ = function (n) {
                    if (delete e.__onWebMessengerHostReady__, e[t] = n, o)
                        for (var r = n.init.apply(n, o), s = 0; s < c.length; s++) {
                            var u = c[s];
                            r = "t" === u.type ? r.then(u.next) : r.catch(u.next);
                        }
                    a && n.render.apply(n, a), p && n.destroy.apply(n, p);
                    for (s = 0; s < i.length; s++) n.on.apply(n, i[s]);
                };
                var u = new XMLHttpRequest();
                u.addEventListener("load", s);
                u.open("GET", "https://webchat.eazy.im/loader.json", true);
                u.responseType = "json";
                u.send();
            }(window, document, "Eazy");
        };

        loadEazyChat();

        // Initialize the Eazy chat
        window.Eazy.init({
            appId: '61682d6673fbbb00df931418',
            businessIconUrl:  img ,
            businessName: 'How can we help you?',
            buttonIconUrl: img ,
            locale: 'en-US',
            region: 'eu-1',
            customText: {
                headerText: 'Chat with us',
                introductionText: 'Powered by: Keytime.sa',
                inputPlaceholder: 'Please Type a message...',
                sendButtonText: 'send',
                conversationTimestampHeaderFormat: 'DD MMMM, HH:mm'
            }
        });
        setKey(prevKey => prevKey + 1);
    }, []);

    return (
        <div key={key}>
            {/* You can add additional HTML or React components here */}
        </div>
    );
};

export default ChatComponent;