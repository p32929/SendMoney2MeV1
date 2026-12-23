import React from 'react';

const SvgHelper = (props) => {
    const {path, color = "#FFF", size = 24} = props

    return (
        <svg style={{width: size, height: size}} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path fill={color}
                  d={path}/>
        </svg>
    );
}

export default SvgHelper;
