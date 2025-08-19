// import { useEffect } from "react";

// const AnimatedListItem = ({ benefit }) => {
//     const [ref, inView] = useInView({
//         triggerOnce: true,
//         threshold: 0.5,
//     });

//     useEffect(() => {
//         if (inView) {
//             gsap.to(ref.current, { opacity: 0, rotationY: 180, duration: 0.5 });
//         }
//     }, [inView]);

//     return (
//         <li ref={ref}>
//             {benefit.description}
//         </li>
//     );
// };

// export default AnimatedListItem;