import styled, { css } from "styled-components";

export const Button = styled.button`
    padding: 0.5rem 3rem;
    border-radius: 20px;
    cursor: pointer;
    border: none;
    width: 100%;
    transition: 0.4s;

    ${(props) =>
        props.delete &&
        css`
            background: tomato;
        `}

    ${(props) =>
        props.green &&
        css`
            background: #588157;
            color: white;
        `}
    

    &:hover {
        box-shadow: rgba(58, 90, 64) 0px 5px 15px;
    }
`;
