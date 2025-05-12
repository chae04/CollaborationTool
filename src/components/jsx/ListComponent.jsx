import React from "react";
import '../css/ListComponent.css';

function ListComponent({ key, card }) {
    return (
        <div class="card">
            <h4>{card.content}</h4>
            <p>여기에 설명</p>
        </div>
    )
}

export default ListComponent;