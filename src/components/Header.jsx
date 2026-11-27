import { NavLink } from "react-router-dom";
import styled from "styled-components";

const StyledLink = styled(NavLink)`
    background-color: blue;
    color: white;

    &.active {
      background-color: orange;
    }
`;

export default function Header() {
    return (
        <header>
            <nav>
                <StyledLink to="/">Home</StyledLink>
                <StyledLink to="/movies">Movies</StyledLink>
            </nav>
        </header>
    );
}