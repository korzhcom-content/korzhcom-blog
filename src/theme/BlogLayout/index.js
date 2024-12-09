import React from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import BlogSidebar from '@theme/BlogSidebar';

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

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

export default function BlogLayout(props) {
    const {sidebar, toc, children, ...layoutProps} = props;
    const hasSidebar = sidebar && sidebar.items.length > 0;
    return (
        <Layout {...layoutProps}>
            <div className="container margin-vert--lg">
                <div className="row">
                    <BlogSidebar sidebar={sidebar}/>
                    <main
                        className={clsx('col', {
                            'col--6': hasSidebar,
                            'col--9 col--offset-1': !hasSidebar,
                        })}>
                        {children}
                    </main>
                    {!toc &&
                        <div className="col col--3">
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
                                        Adaptive CRUD for ASP.NET Core web apps. 10 minutes to set up. Open-source!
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
                        </div>
                    }
                    {toc && <div className="col col--2">{toc}</div>}
                </div>
            </div>
        </Layout>
    );
}
