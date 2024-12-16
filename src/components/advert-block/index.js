import Slider from "react-slick";
import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const SliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    accessibility: true,
    adaptiveHeight: true,
    autoplay: true,
    autoplaySpeed: 5000,
}

export default function () {
    return (
        <Slider {...SliderSettings}>
            <div className="slider__slide">
                <div className="slider__slide-text">
                    Adaptive CRUD for ASP.NET Core web apps. 10 minutes to set up. Open-source!
                </div>
                <div>
                    <a className="slider__slide-action" href="https://github.com/KorzhCom/EasyData?utm_source=blog&utm_medium=content&utm_campaign=kblog_banner">
                        Get EasyData Now!
                    </a>
                </div>
            </div>
    
            <div className="slider__slide">
                <div className="slider__slide-text">
                    Don't build reporting functionality from scratch. Use our ready-made solution template for ASP.NET Core!
                </div>
                <div>
                    <a className="slider__slide-action" href="https://korzh.com/easy-report-starter-kit?utm_source=blog&utm_medium=content&utm_campaign=kblog_banner">
                        Get EasyReport Starter KIT!
                    </a>
                </div>
            </div>
    
            <div className="slider__slide">
                <div className="slider__slide-text">
                    Need advanced search or data filtering functionality in your .NET project? EasyQuery to the resque!
                </div>
                <div>
                    <a className="slider__slide-action" href="https://korzh.com/easyquery?utm_source=blog&utm_medium=content&utm_campaign=kblog_banner">
                        Install EasyQuery!
                    </a>
                </div>
            </div>
    
        </Slider>
    )
}