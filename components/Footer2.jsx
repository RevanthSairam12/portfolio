import ScrollVelocity from './ui/ScrollVelocity';
import RotatingButton from './ui/RotatingButton';
import FlowingMenu from './ui/FlowingMenu';
const Footer2 = () => {

    const demoItems = [
        { link: 'https://www.linkedin.com/in/revanth-gudimetla-9a2565280/', text: 'LinkedIn', image: '/link.svg' },
        { link: 'https://instagram.com/revanth_1289', text: 'Instagram', image: '/insta.svg' }
    ];

    return (
        <div className='relative mt-24'>
            <ScrollVelocity
                texts='Follow Me'
                velocity={100}
                className="custom-scroll-text"
            />
            {/* <RotatingButton/> */}
            <div className='-mt-40' style={{ height: '600px', position: 'relative' }}>
                <FlowingMenu items={demoItems} />
            </div>
        </div>
    )

}

export default Footer2