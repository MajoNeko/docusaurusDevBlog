# Unsigned JWT

[Loom video](https://www.loom.com/share/9ec4b0c68aa343b0a5ef8d16cec4778d)
:::tip

> This is for educational purposes only.

:::

## Vulnerable Components

Forge an essentially unsigned JWT token that impersonates the (non-existing) user `jwtn3d@juice-sh.op`.

## Table of Contents

0. [**Introduction**](#unsigned-jwt)

1. [**Process**](#process)

2. [**Impact and consequences**](#impact-and-consequences)

3. [**Suggested fix**](#suggested-fix)

## Process

The token verification route reads the alg field from the  untrusted token header and dispatches verification accordingly. When the header declares `none`, the underlying library skips signature checking entirely and the token is accepted as authentic. The application never constrains the set of algorithms it will accepts, so the token itself decides how it is validated.

### Steps

**Proof of concept:**

1. ![original token](docs/token.png)

2. ![decode token](docs/decodedToken.png)

3. ![change token algorithm in header to none](docs/forgedNoneHeader.png)

4. ![change email in token payload](docs/forgedPaylod.png)

5. ![resend request with altered token](docs/forgedResponse.png)

or:

`curl -H "Authorization: Bearer <token>" http://localhost:3000/rest/user/whoami`

This leads to a HTTP 200 with the impersonated users profile and non existent email in the response body. Administrative routes accetped the same token, granting full administrative access without any credential or valid signature.

## Impact and consequences

The attack requires a single crafted HTTP request and no special conditions. Token structure is documented in RFC 7519 and tooling to construct unsigned tokens is freely available. Any user able to reach the login endpoint can obtain a token to start from. This makes the likelyhood of reapeting this attack high and easily achievable.

The direct impact is complete authentication bypass on the affected API. Cascading business impact includes unauthorised access to all user records, order and payment data, and administrative functions; potential regulatory exposure under GDPR Art. 32 for failure to implement appropriate technical measures; and reputational damage from a breach that leaves no distinguishing audit trail.

## Suggested fix

Pass an explicit algorithm allowlist to the verification call so the token cannot dictate how it is checked: `jwt.verify(token, secret, { algorithms: ['HS256'] });` Aditionally, reject any token with an emtpy signature segment before verification, and re-validate the claim against the datastore on each request rather than trusting the role claim.

A more in depth report can found here: [Unsigned JWT](Unsigned-JWT-Pentest.md).
