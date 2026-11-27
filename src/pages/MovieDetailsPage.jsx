import { NavLink, Outlet } from "react-router-dom";
import styled from "styled-components";

const StyledLink = styled(NavLink)`
    background-color: blue;
    color: white;

    &.active {
      background-color: orange;
    }
`;


export default function MoviesDetailsPage() {
    return (
        <main>
            <h1>Details about a certain movie</h1>
            <StyledLink to="reviews">Reviews</StyledLink>
            <StyledLink to="cast">Cast</StyledLink>
            <Outlet/>
        </main>
    );
}