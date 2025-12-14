"use strict";
/**
 * Example tests for Button component using Jest + React Testing Library
 *
 * To run these tests, you'll need to install:
 * npm install --save-dev jest @testing-library/react @testing-library/jest-dom @testing-library/user-event
 *
 * And configure Jest in package.json or jest.config.js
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
var Button_1 = require("../Button");
var lucide_react_1 = require("lucide-react");
describe('Button Component', function () {
    describe('Rendering', function () {
        it('renders with children text', function () {
            (0, react_1.render)(<Button_1.Button>Click me</Button_1.Button>);
            expect(react_1.screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
        });
        it('renders with icon on the left', function () {
            (0, react_1.render)(<Button_1.Button icon={lucide_react_1.Mail} iconPosition="left">
          Send Email
        </Button_1.Button>);
            expect(react_1.screen.getByRole('button', { name: /send email/i })).toBeInTheDocument();
        });
        it('renders with icon on the right', function () {
            (0, react_1.render)(<Button_1.Button icon={lucide_react_1.Mail} iconPosition="right">
          Send Email
        </Button_1.Button>);
            expect(react_1.screen.getByRole('button', { name: /send email/i })).toBeInTheDocument();
        });
    });
    describe('Variants', function () {
        it('renders primary variant', function () {
            (0, react_1.render)(<Button_1.Button variant="primary">Primary</Button_1.Button>);
            var button = react_1.screen.getByRole('button');
            expect(button).toHaveClass('bg-primary');
        });
        it('renders secondary variant', function () {
            (0, react_1.render)(<Button_1.Button variant="secondary">Secondary</Button_1.Button>);
            var button = react_1.screen.getByRole('button');
            expect(button).toHaveClass('glass');
        });
        it('renders ghost variant', function () {
            (0, react_1.render)(<Button_1.Button variant="ghost">Ghost</Button_1.Button>);
            var button = react_1.screen.getByRole('button');
            expect(button).toHaveClass('bg-transparent');
        });
        it('renders outline variant', function () {
            (0, react_1.render)(<Button_1.Button variant="outline">Outline</Button_1.Button>);
            var button = react_1.screen.getByRole('button');
            expect(button).toHaveClass('border-2');
        });
    });
    describe('Sizes', function () {
        it('renders small size', function () {
            (0, react_1.render)(<Button_1.Button size="sm">Small</Button_1.Button>);
            var button = react_1.screen.getByRole('button');
            expect(button).toHaveClass('px-3', 'py-1.5', 'text-sm');
        });
        it('renders medium size by default', function () {
            (0, react_1.render)(<Button_1.Button>Medium</Button_1.Button>);
            var button = react_1.screen.getByRole('button');
            expect(button).toHaveClass('px-4', 'py-2.5');
        });
        it('renders large size', function () {
            (0, react_1.render)(<Button_1.Button size="lg">Large</Button_1.Button>);
            var button = react_1.screen.getByRole('button');
            expect(button).toHaveClass('px-6', 'py-3.5', 'text-lg');
        });
    });
    describe('States', function () {
        it('renders loading state', function () {
            (0, react_1.render)(<Button_1.Button loading>Loading</Button_1.Button>);
            expect(react_1.screen.getByText(/loading\.\.\./i)).toBeInTheDocument();
        });
        it('is disabled when loading', function () {
            (0, react_1.render)(<Button_1.Button loading>Submit</Button_1.Button>);
            expect(react_1.screen.getByRole('button')).toBeDisabled();
        });
        it('is disabled when disabled prop is true', function () {
            (0, react_1.render)(<Button_1.Button disabled>Disabled</Button_1.Button>);
            expect(react_1.screen.getByRole('button')).toBeDisabled();
        });
    });
    describe('Interactions', function () {
        it('calls onClick handler when clicked', function () { return __awaiter(void 0, void 0, void 0, function () {
            var handleClick, user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        handleClick = jest.fn();
                        user = user_event_1.default.setup();
                        (0, react_1.render)(<Button_1.Button onClick={handleClick}>Click me</Button_1.Button>);
                        return [4 /*yield*/, user.click(react_1.screen.getByRole('button'))];
                    case 1:
                        _a.sent();
                        expect(handleClick).toHaveBeenCalledTimes(1);
                        return [2 /*return*/];
                }
            });
        }); });
        it('does not call onClick when disabled', function () { return __awaiter(void 0, void 0, void 0, function () {
            var handleClick, user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        handleClick = jest.fn();
                        user = user_event_1.default.setup();
                        (0, react_1.render)(<Button_1.Button disabled onClick={handleClick}>
          Click me
        </Button_1.Button>);
                        return [4 /*yield*/, user.click(react_1.screen.getByRole('button'))];
                    case 1:
                        _a.sent();
                        expect(handleClick).not.toHaveBeenCalled();
                        return [2 /*return*/];
                }
            });
        }); });
        it('does not call onClick when loading', function () { return __awaiter(void 0, void 0, void 0, function () {
            var handleClick, user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        handleClick = jest.fn();
                        user = user_event_1.default.setup();
                        (0, react_1.render)(<Button_1.Button loading onClick={handleClick}>
          Submit
        </Button_1.Button>);
                        return [4 /*yield*/, user.click(react_1.screen.getByRole('button'))];
                    case 1:
                        _a.sent();
                        expect(handleClick).not.toHaveBeenCalled();
                        return [2 /*return*/];
                }
            });
        }); });
    });
    describe('Accessibility', function () {
        it('has proper button role', function () {
            (0, react_1.render)(<Button_1.Button>Accessible</Button_1.Button>);
            expect(react_1.screen.getByRole('button')).toBeInTheDocument();
        });
        it('can be focused with keyboard', function () {
            (0, react_1.render)(<Button_1.Button>Focus me</Button_1.Button>);
            var button = react_1.screen.getByRole('button');
            button.focus();
            expect(button).toHaveFocus();
        });
        it('supports custom aria attributes', function () {
            (0, react_1.render)(<Button_1.Button aria-label="Custom label">Icon only</Button_1.Button>);
            expect(react_1.screen.getByRole('button', { name: 'Custom label' })).toBeInTheDocument();
        });
    });
});
