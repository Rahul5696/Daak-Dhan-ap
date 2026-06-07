import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        primary: {
            main: "#5B7CFA", // Royal Blue
        },
        secondary: {
            main: "#7C5DFA", // Soft Purple
        },
        warning: {
            main: "#F4B63D", // Amber/Gold
        },
        background: {
            default: "#F5F6FA",
            paper: "rgba(255, 255, 255, 0.65)",
        },
        text: {
            primary: "#2E3440",
            secondary: "#7B8794",
        },
        error: {
            main: "#c80018",
        }
    },

    typography: {
        fontFamily: "'Inter', sans-serif",
        h4: {
            fontWeight: 600,
            letterSpacing: "-0.02em",
        },
        h5: {
            fontWeight: 600,
            letterSpacing: "-0.01em",
        },
        h6: {
            fontWeight: 600,
            letterSpacing: "-0.01em",
        },
        body1: {
            letterSpacing: "-0.005em",
        },
        body2: {
            letterSpacing: "-0.005em",
        }
    },

    components: {
        MuiCssBaseline: {
            styleOverrides: {
                body: {
                    background: "linear-gradient(135deg, #F5F6FA 0%, #EEF1F7 50%, #F8F9FC 100%)",
                    backgroundAttachment: "fixed",
                    minHeight: "100vh",
                    fontFamily: "'Inter', sans-serif",
                }
            }
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundColor: "rgba(255, 255, 255, 0.65)",
                    backdropFilter: "blur(16px)",
                    WebkitBackdropFilter: "blur(16px)",
                    borderRadius: "24px",
                    border: "1px solid rgba(255, 255, 255, 0.4)",
                    boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.04), inset 0 1px 0 0 rgba(255,255,255,0.2)",
                    backgroundImage: "none",
                },
            },
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: "24px",
                    textTransform: "none",
                    fontWeight: 600,
                    padding: "8px 24px",
                    transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                    "&:hover": {
                        transform: "translateY(-1.5px)",
                        boxShadow: "0 4px 12px rgba(91, 124, 250, 0.12)",
                    },
                    "&:active": {
                        transform: "translateY(0)",
                    }
                },
                containedPrimary: {
                    background: "linear-gradient(135deg, #5B7CFA 0%, #7C5DFA 100%)",
                    color: "#ffffff",
                    boxShadow: "0 4px 14px 0 rgba(91, 124, 250, 0.25)",
                    "&:hover": {
                        background: "linear-gradient(135deg, #4A6BEA 0%, #6B4CEA 100%)",
                        boxShadow: "0 6px 20px 0 rgba(91, 124, 250, 0.35)",
                    }
                },
                outlinedPrimary: {
                    borderColor: "rgba(91, 124, 250, 0.4)",
                    color: "#5B7CFA",
                    borderWidth: "1.5px",
                    "&:hover": {
                        borderWidth: "1.5px",
                        borderColor: "#5B7CFA",
                        background: "rgba(91, 124, 250, 0.05)",
                    }
                }
            },
        },
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    borderRadius: "16px",
                    backgroundColor: "rgba(255, 255, 255, 0.45)",
                    transition: "all 0.2s ease-in-out",
                    "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "rgba(0, 0, 0, 0.06)",
                        borderRadius: "16px",
                    },
                    "&:hover .MuiOutlinedInput-notchedOutline": {
                        borderColor: "rgba(91, 124, 250, 0.3)",
                    },
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#5B7CFA",
                        borderWidth: "1.5px",
                    }
                }
            }
        },
        MuiTableContainer: {
            styleOverrides: {
                root: {
                    borderRadius: "16px",
                    boxShadow: "none",
                    border: "none",
                    backgroundColor: "transparent",
                }
            }
        },
        MuiTableCell: {
            styleOverrides: {
                root: {
                    borderBottom: "1px solid rgba(0, 0, 0, 0.04)",
                    padding: "16px 20px",
                    color: "#2E3440",
                    fontWeight: 500,
                },
                head: {
                    fontWeight: 600,
                    color: "#7B8794",
                    fontSize: "0.78rem",
                    letterSpacing: "0.04em",
                    borderBottom: "2px solid rgba(0, 0, 0, 0.05)",
                    backgroundColor: "rgba(0, 0, 0, 0.01)",
                }
            }
        },
        MuiTableRow: {
            styleOverrides: {
                root: {
                    transition: "background-color 0.2s ease",
                    "&.MuiTableRow-hover:hover": {
                        backgroundColor: "rgba(91, 124, 250, 0.035)",
                    }
                }
            }
        },
        MuiSwitch: {
            styleOverrides: {
                root: {
                    width: 42,
                    height: 26,
                    padding: 0,
                    "& .MuiSwitch-switchBase": {
                        padding: 0,
                        margin: 2,
                        transitionDuration: "300ms",
                        "&.Mui-checked": {
                            transform: "translateX(16px)",
                            color: "#ffffff",
                            "+ .MuiSwitch-track": {
                                backgroundColor: "#5B7CFA",
                                opacity: 1,
                                border: 0,
                            },
                        },
                    },
                    "& .MuiSwitch-thumb": {
                        boxSizing: "border-box",
                        width: 22,
                        height: 22,
                        boxShadow: "0 2px 4px 0 rgba(0, 35, 11, 0.15)",
                    },
                    "& .MuiSwitch-track": {
                        borderRadius: 26 / 2,
                        backgroundColor: "#E9E9EA",
                        opacity: 1,
                    },
                }
            }
        },
        MuiDialog: {
            styleOverrides: {
                paper: {
                    backgroundColor: "rgba(255, 255, 255, 0.85)",
                    backdropFilter: "blur(24px)",
                    WebkitBackdropFilter: "blur(24px)",
                    borderRadius: "24px",
                    border: "1px solid rgba(255, 255, 255, 0.5)",
                    boxShadow: "0 24px 64px rgba(31, 38, 135, 0.08)",
                }
            }
        },
        MuiDialogTitle: {
            styleOverrides: {
                root: {
                    fontWeight: 600,
                    color: "#2E3440",
                    padding: "24px 24px 16px",
                }
            }
        },
        MuiDialogActions: {
            styleOverrides: {
                root: {
                    padding: "16px 24px 24px",
                }
            }
        },
        MuiTablePagination: {
            styleOverrides: {
                root: {
                    borderTop: "1px solid rgba(0, 0, 0, 0.04)",
                    color: "#7B8794",
                }
            }
        }
    },
});

export default theme;