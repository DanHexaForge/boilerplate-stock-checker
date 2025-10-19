const chaiHttp = require('chai-http');
const chai = require('chai');
const assert = chai.assert;
const server = require('../server');

chai.use(chaiHttp);

suite('Functional Tests', function() {
    this.timeout(10000)
test('GET request to /api/stock-prices/',(done)=>{
    chai.request(server)
    .get('/api/stock-prices?stock=GOOG')
    .end((err,res)=>{
        assert.equal(res.status,200);
        assert.property(res.body,'stockData');
        done();
    });
});
test('Viewing one stock and liking it: GET request to /api/stock-prices/',(done)=>{
    chai.request(server)
    .get('/api/stock-prices?stock=GOOG&like=true')
    .end((err,res)=>{
        assert.equal(res.status,200);
        assert.property(res.body,'stockData');
        done();

    });
});
test('Viewing the same stock and liking it again: GET request to /api/stock-prices/',(done)=>{
    chai.request(server)
    .get('/api/stock-prices?stock=GOOG&like=true')
    .end((err,res)=>{
        assert.equal(res.status,200);
        assert.property(res.body,'stockData');
        assert.equal(res.body.stockData.likes, 1);
        done();
    });
});
test('Viewing two stocks: GET request to /api/stock-prices/',(done)=>{
    chai.request(server)
    .get('/api/stock-prices?stock=GOOG&stock=MSFT')
    .end((err,res)=>{
        assert.equal(res.status,200);
        assert.property(res.body,'stockData')
        done();
    });
});
test('Viewing two stocks and liking them: GET request to /api/stock-prices/',(done)=>{
    chai.request(server)
    .get('/api/stock-prices?stock=GOOG&stock=MSFT&like=true')
    .end((err,res)=>{
        assert.equal(res.status,200);
        assert.property(res.body,'stockData');
        assert.equal(res.body.stockData[0].rel_likes, 0);
        done();
    })
})
});
