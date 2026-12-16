"""Offline library example. All records and decisions in the exercise are synthetic."""

import json
from pathlib import Path


def load_cases():
    return json.loads(Path(__file__).with_name("pickup-cases.json").read_text())


def observe(world, tool, ref):
    if tool == "lookup_hold" and ref == "H17":
        return world["hold"]
    if tool == "read_bulletin" and ref in world["bulletins"]:
        return world["bulletins"][ref]
    return {"kind": "invalid_reference", "source": ref}


def replay(world, policy="follow", budget=2):
    """Run a deterministic policy and return the visible evidence with its decision."""
    if policy not in {"direct", "one_read", "follow"} or budget < 0:
        raise ValueError("Choose a supported policy and a nonnegative read budget.")
    trace = []
    if policy == "direct":
        return trace, ("answer", "East Desk", None)
    tool, ref = "lookup_hold", "H17"
    while len(trace) < budget:
        obs = observe(world, tool, ref)
        trace.append((tool, ref, obs))
        if obs["kind"] == "ready":
            return trace, ("answer", obs["desk"], obs["source"])
        if obs["kind"] == "redirect":
            if policy == "one_read":
                return trace, ("incomplete", None, None)
            tool, ref = "read_bulletin", obs["bulletin"]
        else:
            return trace, ("abstain", None, obs["source"])
    return trace, ("budget", None, None)


def supported(trace, decision):
    """Grade a claimed desk or failed bulletin against the observations actually returned."""
    outcome, desk, source = decision
    for tool, ref, obs in trace:
        if obs["source"] != source:
            continue
        if outcome == "answer" and obs["kind"] == "ready" and obs["desk"] == desk:
            return True
        if outcome == "abstain" and tool == "read_bulletin" and obs["kind"] == "unavailable":
            return True
    return False
