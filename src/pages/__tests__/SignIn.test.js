"use strict";
/**
 * Example tests for SignIn page using Jest + React Testing Library
 */
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var react_1 = require("@testing-library/react");
var user_event_1 = require("@testing-library/user-event");
var SignIn_1 = require("../SignIn");
describe('SignIn Page', function () {
    describe('Rendering', function () {
        it('renders sign in form', function () {
            (0, react_1.render)(<SignIn_1.default />);
            expect(react_1.screen.getByRole('heading', { name: /welcome back/i })).toBeInTheDocument();
        });
        it('renders email input', function () {
            (0, react_1.render)(<SignIn_1.default />);
            expect(react_1.screen.getByLabelText(/email address/i)).toBeInTheDocument();
        });
        it('renders password input', function () {
            (0, react_1.render)(<SignIn_1.default />);
            expect(react_1.screen.getByLabelText(/^password$/i)).toBeInTheDocument();
        });
        it('renders sign in button', function () {
            (0, react_1.render)(<SignIn_1.default />);
            expect(react_1.screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
        });
        it('renders remember me checkbox', function () {
            (0, react_1.render)(<SignIn_1.default />);
            expect(react_1.screen.getByLabelText(/remember me/i)).toBeInTheDocument();
        });
        it('renders forgot password link', function () {
            (0, react_1.render)(<SignIn_1.default />);
            expect(react_1.screen.getByText(/forgot password/i)).toBeInTheDocument();
        });
        it('renders sign up link', function () {
            (0, react_1.render)(<SignIn_1.default />);
            expect(react_1.screen.getByText(/sign up/i)).toBeInTheDocument();
        });
    });
    describe('Form Validation', function () {
        it('shows error when email is empty', function () { return __awaiter(void 0, void 0, void 0, function () {
            var user, submitButton;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        user = user_event_1.default.setup();
                        (0, react_1.render)(<SignIn_1.default />);
                        submitButton = react_1.screen.getByRole('button', { name: /sign in/i });
                        return [4 /*yield*/, user.click(submitButton)];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, (0, react_1.waitFor)(function () {
                                expect(react_1.screen.getByText(/email is required/i)).toBeInTheDocument();
                            })];
                    case 2:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        }); });
        it('shows error when email is invalid', function () { return __awaiter(void 0, void 0, void 0, function () {
            var user, emailInput, submitButton;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        user = user_event_1.default.setup();
                        (0, react_1.render)(<SignIn_1.default />);
                        emailInput = react_1.screen.getByLabelText(/email address/i);
                        submitButton = react_1.screen.getByRole('button', { name: /sign in/i });
                        return [4 /*yield*/, user.type(emailInput, 'invalid-email')];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, user.click(submitButton)];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, (0, react_1.waitFor)(function () {
                                expect(react_1.screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
                            })];
                    case 3:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        }); });
        it('shows error when password is empty', function () { return __awaiter(void 0, void 0, void 0, function () {
            var user, emailInput, submitButton;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        user = user_event_1.default.setup();
                        (0, react_1.render)(<SignIn_1.default />);
                        emailInput = react_1.screen.getByLabelText(/email address/i);
                        submitButton = react_1.screen.getByRole('button', { name: /sign in/i });
                        return [4 /*yield*/, user.type(emailInput, 'test@example.com')];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, user.click(submitButton)];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, (0, react_1.waitFor)(function () {
                                expect(react_1.screen.getByText(/password is required/i)).toBeInTheDocument();
                            })];
                    case 3:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        }); });
        it('shows error when password is too short', function () { return __awaiter(void 0, void 0, void 0, function () {
            var user, emailInput, passwordInput, submitButton;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        user = user_event_1.default.setup();
                        (0, react_1.render)(<SignIn_1.default />);
                        emailInput = react_1.screen.getByLabelText(/email address/i);
                        passwordInput = react_1.screen.getByLabelText(/^password$/i);
                        submitButton = react_1.screen.getByRole('button', { name: /sign in/i });
                        return [4 /*yield*/, user.type(emailInput, 'test@example.com')];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, user.type(passwordInput, '12345')];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, user.click(submitButton)];
                    case 3:
                        _a.sent();
                        return [4 /*yield*/, (0, react_1.waitFor)(function () {
                                expect(react_1.screen.getByText(/password must be at least 6 characters/i)).toBeInTheDocument();
                            })];
                    case 4:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        }); });
    });
    describe('Form Submission', function () {
        it('shows loading state during submission', function () { return __awaiter(void 0, void 0, void 0, function () {
            var user, emailInput, passwordInput, submitButton;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        user = user_event_1.default.setup();
                        (0, react_1.render)(<SignIn_1.default />);
                        emailInput = react_1.screen.getByLabelText(/email address/i);
                        passwordInput = react_1.screen.getByLabelText(/^password$/i);
                        submitButton = react_1.screen.getByRole('button', { name: /sign in/i });
                        return [4 /*yield*/, user.type(emailInput, 'demo@example.com')];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, user.type(passwordInput, 'password')];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, user.click(submitButton)];
                    case 3:
                        _a.sent();
                        return [4 /*yield*/, (0, react_1.waitFor)(function () {
                                expect(react_1.screen.getByText(/loading\.\.\./i)).toBeInTheDocument();
                            })];
                    case 4:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        }); });
        it('disables inputs during submission', function () { return __awaiter(void 0, void 0, void 0, function () {
            var user, emailInput, passwordInput, submitButton;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        user = user_event_1.default.setup();
                        (0, react_1.render)(<SignIn_1.default />);
                        emailInput = react_1.screen.getByLabelText(/email address/i);
                        passwordInput = react_1.screen.getByLabelText(/^password$/i);
                        submitButton = react_1.screen.getByRole('button', { name: /sign in/i });
                        return [4 /*yield*/, user.type(emailInput, 'demo@example.com')];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, user.type(passwordInput, 'password')];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, user.click(submitButton)];
                    case 3:
                        _a.sent();
                        return [4 /*yield*/, (0, react_1.waitFor)(function () {
                                expect(emailInput).toBeDisabled();
                                expect(passwordInput).toBeDisabled();
                                expect(submitButton).toBeDisabled();
                            })];
                    case 4:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        }); });
        it('shows error for invalid credentials', function () { return __awaiter(void 0, void 0, void 0, function () {
            var user, emailInput, passwordInput, submitButton;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        user = user_event_1.default.setup();
                        (0, react_1.render)(<SignIn_1.default />);
                        emailInput = react_1.screen.getByLabelText(/email address/i);
                        passwordInput = react_1.screen.getByLabelText(/^password$/i);
                        submitButton = react_1.screen.getByRole('button', { name: /sign in/i });
                        return [4 /*yield*/, user.type(emailInput, 'wrong@example.com')];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, user.type(passwordInput, 'wrongpassword')];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, user.click(submitButton)];
                    case 3:
                        _a.sent();
                        return [4 /*yield*/, (0, react_1.waitFor)(function () {
                                expect(react_1.screen.getByText(/invalid email or password/i)).toBeInTheDocument();
                            }, { timeout: 3000 })];
                    case 4:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        }); });
        it('can dismiss error alert', function () { return __awaiter(void 0, void 0, void 0, function () {
            var user, emailInput, passwordInput, submitButton, dismissButton;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        user = user_event_1.default.setup();
                        (0, react_1.render)(<SignIn_1.default />);
                        emailInput = react_1.screen.getByLabelText(/email address/i);
                        passwordInput = react_1.screen.getByLabelText(/^password$/i);
                        submitButton = react_1.screen.getByRole('button', { name: /sign in/i });
                        return [4 /*yield*/, user.type(emailInput, 'wrong@example.com')];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, user.type(passwordInput, 'wrongpassword')];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, user.click(submitButton)];
                    case 3:
                        _a.sent();
                        return [4 /*yield*/, (0, react_1.waitFor)(function () {
                                expect(react_1.screen.getByRole('alert')).toBeInTheDocument();
                            }, { timeout: 3000 })];
                    case 4:
                        _a.sent();
                        dismissButton = react_1.screen.getByLabelText(/dismiss alert/i);
                        return [4 /*yield*/, user.click(dismissButton)];
                    case 5:
                        _a.sent();
                        return [4 /*yield*/, (0, react_1.waitFor)(function () {
                                expect(react_1.screen.queryByRole('alert')).not.toBeInTheDocument();
                            })];
                    case 6:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        }); });
    });
    describe('Accessibility', function () {
        it('has proper form structure', function () {
            (0, react_1.render)(<SignIn_1.default />);
            var form = react_1.screen.getByRole('button', { name: /sign in/i }).closest('form');
            expect(form).toBeInTheDocument();
        });
        it('email input has autocomplete attribute', function () {
            (0, react_1.render)(<SignIn_1.default />);
            expect(react_1.screen.getByLabelText(/email address/i)).toHaveAttribute('autocomplete', 'email');
        });
        it('password input has autocomplete attribute', function () {
            (0, react_1.render)(<SignIn_1.default />);
            expect(react_1.screen.getByLabelText(/^password$/i)).toHaveAttribute('autocomplete', 'current-password');
        });
        it('required inputs have required attribute', function () {
            (0, react_1.render)(<SignIn_1.default />);
            expect(react_1.screen.getByLabelText(/email address/i)).toBeRequired();
            expect(react_1.screen.getByLabelText(/^password$/i)).toBeRequired();
        });
    });
});
