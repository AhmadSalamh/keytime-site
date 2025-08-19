import { useState, useEffect } from 'react';
import './GlushTitle.scss';
import { useLanguage } from '../../context/LanguageContext ';

const TitleRotator = () => {
    const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
    const { language } = useLanguage();
    const titles = [
        { title: "Empowering ", completeTitle: "Innovation", title_ar: "رؤية تمكن", completeTitle_ar: " ابتكارك" },
        { title: "Empowering ", completeTitle: "Solutions", title_ar: "رؤية تمكن", completeTitle_ar: "  اعمالك" },
        { title: "Empowering  ", completeTitle: "your vision", title_ar: "رؤية تمكن", completeTitle_ar: "  اهدافك " }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTitleIndex(prevIndex => {
                if (prevIndex === titles.length - 1) {
                    clearInterval(interval); // Stop the interval
                    return prevIndex; // Return the same index
                } else {
                    return prevIndex + 1; // Move to the next index
                }
            });
        }, 3000); // Change 3000 to adjust the interval duration in milliseconds

        return () => clearInterval(interval);
    }, []);

    return (
        <div className='glush-title'>
            <h1>
                <span>
                    {language === 'ar' ? titles[currentTitleIndex].title_ar : titles[currentTitleIndex].title}
                    {language === 'ar' ? titles[currentTitleIndex].completeTitle_ar : titles[currentTitleIndex].completeTitle}
                </span>
                <div>
                    <span>
                    </span>
                </div>
            </h1>
        </div>
    );
};

export default TitleRotator;
