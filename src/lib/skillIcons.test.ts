import { describe, it, expect } from 'vitest';
import React from 'react';
import { getSkillIcon, AVAILABLE_ICONS } from './skillIcons';

// ─── helpers ─────────────────────────────────────────────────────────────────

function asElement(node: unknown): React.ReactElement {
    return node as React.ReactElement;
}

// ─── getSkillIcon ─────────────────────────────────────────────────────────────

describe('getSkillIcon', () => {

    // ── happy path ────────────────────────────────────────────────────────────

    describe('known icon — no color', () => {
        it('returns a valid React element', () => {
            const el = getSkillIcon('RiReactjsFill');
            expect(React.isValidElement(el)).toBe(true);
        });

        it('type is a function component, not a DOM string', () => {
            const el = getSkillIcon('SiTypescript');
            expect(typeof asElement(el).type).toBe('function');
        });

        it('does not receive a color prop', () => {
            const el = getSkillIcon('SiRust');
            expect(asElement(el).props.color).toBeUndefined();
        });
    });

    describe('known icon — with color', () => {
        it('returns a valid React element', () => {
            const el = getSkillIcon('RiReactjsFill', '#61DBFB');
            expect(React.isValidElement(el)).toBe(true);
        });

        it('passes the exact color string as a prop', () => {
            const el = getSkillIcon('RiReactjsFill', '#61DBFB');
            expect(asElement(el).props.color).toBe('#61DBFB');
        });

        it('accepts rgba color strings', () => {
            const el = getSkillIcon('SiDocker', 'rgba(36,150,237,0.8)');
            expect(asElement(el).props.color).toBe('rgba(36,150,237,0.8)');
        });

        it('different colors produce different prop values', () => {
            const red  = getSkillIcon('SiPython', '#FF0000');
            const blue = getSkillIcon('SiPython', '#0000FF');
            expect(asElement(red).props.color).not.toBe(asElement(blue).props.color);
        });
    });

    // ── fallback ──────────────────────────────────────────────────────────────

    describe('unknown icon name — fallback', () => {
        it('returns a valid React element', () => {
            const el = getSkillIcon('NonExistentIcon');
            expect(React.isValidElement(el)).toBe(true);
        });

        it('type is "span" (DOM element)', () => {
            const el = getSkillIcon('NonExistentIcon');
            expect(asElement(el).type).toBe('span');
        });

        it('children is the first 2 chars of the name', () => {
            const el = getSkillIcon('UnknownTool');
            expect(asElement(el).props.children).toBe('Un');
        });

        it('has the expected CSS classes', () => {
            const el = getSkillIcon('SomeMissingIcon');
            expect(asElement(el).props.className).toBe('text-xs opacity-50');
        });

        it('ignores the color argument when falling back', () => {
            const el = getSkillIcon('MissingIcon', '#FF0000');
            expect(asElement(el).type).toBe('span');
            expect(asElement(el).props.color).toBeUndefined();
        });
    });

    describe('empty string name', () => {
        it('returns the fallback span', () => {
            const el = getSkillIcon('');
            expect(asElement(el).type).toBe('span');
        });

        it('children is an empty string (slice(0,2) of "")', () => {
            const el = getSkillIcon('');
            expect(asElement(el).props.children).toBe('');
        });
    });

    // ── icon coverage by package ──────────────────────────────────────────────

    describe('icons are accessible from every package', () => {
        it.each([
            // react-icons/ri
            ['RiReactjsFill'],  ['RiNextjsFill'],  ['RiJavascriptFill'],
            ['RiVuejsFill'],    ['RiSvelteFill'],   ['RiNodejsFill'],
            ['RiGithubFill'],   ['RiTailwindCssFill'], ['RiSupabaseFill'],
            // react-icons/bi
            ['BiLogoTypescript'],  ['BiLogoPostgresql'], ['BiLogoGoLang'],
            ['BiLogoDocker'],      ['BiLogoKubernetes'], ['BiLogoSpringBoot'],
            ['BiLogoGraphql'],     ['BiLogoAws'],
            // react-icons/fa
            ['FaPython'],  ['FaRust'],  ['FaJava'],   ['FaLinux'],
            ['FaDocker'],  ['FaGithub'], ['FaJenkins'], ['FaNodeJs'],
            // react-icons/si — languages
            ['SiTypescript'], ['SiJavascript'], ['SiPython'], ['SiRust'],
            ['SiGo'],         ['SiKotlin'],     ['SiSwift'],  ['SiDart'],
            ['SiScala'],      ['SiElixir'],     ['SiHaskell'], ['SiZig'],
            // react-icons/si — frameworks
            ['SiReact'],       ['SiNextdotjs'],  ['SiVuedotjs'],  ['SiAngular'],
            ['SiSvelte'],      ['SiNuxtdotjs'],  ['SiAstro'],     ['SiRemix'],
            ['SiNestjs'],      ['SiDjango'],     ['SiFastapi'],   ['SiLaravel'],
            ['SiSpringboot'],  ['SiRubyonrails'], ['SiFlutter'],  ['SiExpo'],
            // react-icons/si — databases
            ['SiPostgresql'], ['SiMongodb'], ['SiMysql'],    ['SiRedis'],
            ['SiSqlite'],     ['SiSupabase'], ['SiFirebase'], ['SiNeo4J'],
            // react-icons/si — cloud & devops
            ['SiDocker'],       ['SiKubernetes'],  ['SiTerraform'],
            ['SiAnsible'],      ['SiAmazon'],      ['SiGooglecloud'],
            ['SiDigitalocean'], ['SiVercel'],      ['SiNetlify'],  ['SiGithubactions'],
            // react-icons/si — AI/ML
            ['SiTensorflow'], ['SiPytorch'],   ['SiScikitlearn'], ['SiPandas'],
            ['SiNumpy'],      ['SiJupyter'],   ['SiHuggingface'], ['SiOpenai'],
            ['SiOllama'],     ['SiLangchain'], ['SiAnaconda'],
            // react-icons/si — observability
            ['SiGrafana'], ['SiPrometheus'], ['SiDatadog'], ['SiSentry'], ['SiElasticsearch'],
            // react-icons/si — editors
            ['SiNeovim'], ['SiVim'], ['SiIntellijidea'], ['SiPycharm'], ['SiWebstorm'],
            // react-icons/si — build & testing
            ['SiVite'], ['SiWebpack'], ['SiEsbuild'], ['SiJest'], ['SiVitest'], ['SiCypress'],
            // react-icons/vsc
            ['VscAzureDevops'], ['VscAzure'], ['VscGithub'], ['VscGithubAction'],
            // react-icons/di
            ['DiNodejs'], ['DiMongodb'], ['DiPython'], ['DiReact'], ['DiRust'],
            ['DiGo'],     ['DiJava'],   ['DiLinux'],  ['DiDocker'],
            // react-icons/ai
            ['AiOutlineGithub'], ['AiOutlineDocker'], ['AiOutlineKubernetes'],
            ['AiOutlinePython'], ['AiOutlineLinux'],
        ] as [string][])('getSkillIcon(%s) returns a function component', (name) => {
            const el = getSkillIcon(name);
            expect(React.isValidElement(el)).toBe(true);
            expect(typeof asElement(el).type).toBe('function');
        });
    });

    // ── specific regressions ──────────────────────────────────────────────────

    describe('regression: previously broken icon names', () => {
        it('DiJqueryLogo (not DiJquery) is mapped correctly', () => {
            const el = getSkillIcon('DiJqueryLogo');
            expect(asElement(el).type).not.toBe('span');
        });

        it('SiThreedotjs (not SiThreejsdotjs) is mapped correctly', () => {
            const el = getSkillIcon('SiThreedotjs');
            expect(asElement(el).type).not.toBe('span');
        });

        it('SiNodedotjs (not SiNodejs) is mapped correctly', () => {
            const el = getSkillIcon('SiNodedotjs');
            expect(asElement(el).type).not.toBe('span');
        });

        it('SiNextdotjs (not SiNextjs) is mapped correctly', () => {
            const el = getSkillIcon('SiNextdotjs');
            expect(asElement(el).type).not.toBe('span');
        });
    });

});

// ─── AVAILABLE_ICONS ──────────────────────────────────────────────────────────

describe('AVAILABLE_ICONS', () => {

    it('is an array', () => {
        expect(Array.isArray(AVAILABLE_ICONS)).toBe(true);
    });

    it('contains at least 100 icons', () => {
        expect(AVAILABLE_ICONS.length).toBeGreaterThanOrEqual(100);
    });

    it('contains icons from all 7 packages (ri, bi, fa, si, vsc, di, ai)', () => {
        const prefixes = ['Ri', 'Bi', 'Fa', 'Si', 'Vsc', 'Di', 'Ai'];
        for (const prefix of prefixes) {
            expect(
                AVAILABLE_ICONS.some(name => name.startsWith(prefix)),
                `No icon found with prefix "${prefix}"`
            ).toBe(true);
        }
    });

    it('every entry maps to a function component (no fallback spans)', () => {
        for (const name of AVAILABLE_ICONS) {
            const el = getSkillIcon(name);
            expect(
                typeof asElement(el).type,
                `Expected function component for "${name}", got span`
            ).toBe('function');
        }
    });

    it('contains no duplicate names', () => {
        const unique = new Set(AVAILABLE_ICONS);
        expect(unique.size).toBe(AVAILABLE_ICONS.length);
    });

});
