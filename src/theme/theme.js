import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        primary: {
            main: "#c80018",
        },
        secondary: {
            main: "#1a1a1a",
        },
        background: {
            default: "#f5f5f5",
            paper: "#ffffff",
        },
    },

    typography: {
        fontFamily: "Roboto, sans-serif",
    },

    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: "8px",
                    textTransform: "none",
                },
            },
        },
    },
});

export default theme;